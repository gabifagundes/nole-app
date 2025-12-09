"use client";

import { LuFilePen, LuTrash2 } from "react-icons/lu";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { trpc } from "@/utils/trpc";
import {
  Badge,
  Button,
  ButtonGroup,
  Card,
  HStack,
  IconButton,
  Pagination,
  Progress,
  SkeletonText,
  Spinner,
  Table,
  Text,
  VStack,
} from "@chakra-ui/react";
import CategoriesForm from "./form";
import { iconList } from "@/components/ui/icons-selector";
import TypeTransactionBadge from "@/components/ui/type-transaction-badge";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const DEFAULT_PAGE_SIZE = 10;

const CategoriesListSkeleton = () => {
  const rows = Array.from({ length: DEFAULT_PAGE_SIZE });
  return (
    <>
      {rows.map((_, index) => (
        <Table.Row height={54} key={index}>
          <Table.Cell>
            <SkeletonText noOfLines={1} />
          </Table.Cell>
          <Table.Cell align="center">
            <SkeletonText noOfLines={1} />
          </Table.Cell>
          <Table.Cell align="center">
            <SkeletonText noOfLines={1} />
          </Table.Cell>
          <Table.Cell align="center">
            <SkeletonText noOfLines={1} />
          </Table.Cell>
        </Table.Row>
      ))}
    </>
  );
};

export default function CategoriesList() {
  const [page, setPage] = useState(1);
  const [pageSize] = useState(DEFAULT_PAGE_SIZE);
  const [search, setSearch] = useState("");

  const { data, isLoading, isFetching } = useQuery(
    trpc.categories.getAll.queryOptions({ page, pageSize, search })
  );

  const totalPages = useMemo(
    () => data?.pagination.totalPages || 1,
    [data?.pagination.totalPages]
  );

  const queryClient = useQueryClient();

  const deleteMutation = useMutation(
    trpc.categories.delete.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [["categories", "getAll"]],
        });
      },
    })
  );

  return (
    <Card.Root width="100%">
      <Card.Header
        display="flex"
        flexDirection="row"
        alignItems="center"
        justifyContent="space-between"
        flexWrap="wrap"
      >
        <Text fontSize="lg" fontWeight="bold">
          Categories
        </Text>
        <CategoriesForm
          trigger={
            <Button size="sm" variant="solid">
              <Text hideBelow="sm">Add Category</Text>
              <Text hideFrom="sm">+</Text>
            </Button>
          }
        />
      </Card.Header>
      <Card.Body>
        {data && data.categories.length === 0 && (
          <Text>No categories found. Please add one.</Text>
        )}
        <VStack gap={4}>
          <Table.Root size="sm" variant="outline">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader>Name</Table.ColumnHeader>
                <Table.ColumnHeader>Type</Table.ColumnHeader>
                <Table.ColumnHeader>Budget</Table.ColumnHeader>
                <Table.ColumnHeader textAlign="center">
                  Actions
                </Table.ColumnHeader>
              </Table.Row>
            </Table.Header>

            <Table.Body>
              {isLoading && <CategoriesListSkeleton />}
              {data?.categories.map((item) => (
                <Table.Row key={item.id}>
                  <Table.Cell align="center">
                    <Badge
                      variant="surface"
                      size="sm"
                      colorPalette={item.color ?? "current"}
                    >
                      {item.icon && iconList[item.icon]}
                      {item.name}
                    </Badge>
                  </Table.Cell>
                  <Table.Cell align="center">
                    <TypeTransactionBadge type={item.type} />
                  </Table.Cell>
                  <Table.Cell align="center">R$ {item.budget}</Table.Cell>
                  <Table.Cell textAlign="center">
                    <CategoriesForm
                      category={item}
                      trigger={
                        <Button size="sm" variant="ghost">
                          <LuFilePen />
                        </Button>
                      }
                    />
                    <Button
                      size="sm"
                      variant="ghost"
                      colorScheme="red"
                      loading={
                        deleteMutation.variables?.id === item.id &&
                        deleteMutation.isPending
                      }
                      onClick={() => {
                        deleteMutation.mutate({ id: item.id });
                      }}
                    >
                      <LuTrash2 />
                    </Button>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
          <Pagination.Root
            count={data?.pagination.total ?? 1}
            pageSize={pageSize}
            page={page}
            siblingCount={2}
            onPageChange={(e) => setPage(e.page)}
            colorPalette="gray"
          >
            <ButtonGroup variant="subtle" size="sm">
              <Pagination.PrevTrigger asChild>
                <IconButton disabled={page === 1}>
                  <ChevronLeft />
                </IconButton>
              </Pagination.PrevTrigger>

              <Pagination.Items
                render={(pageItem) => (
                  <IconButton variant={{ base: "outline", _selected: "solid" }}>
                    {pageItem.value}
                  </IconButton>
                )}
              />

              <Pagination.NextTrigger asChild>
                <IconButton
                  disabled={page >= (data?.pagination.totalPages ?? 1)}
                >
                  <ChevronRight />
                </IconButton>
              </Pagination.NextTrigger>
            </ButtonGroup>
          </Pagination.Root>
        </VStack>
      </Card.Body>
    </Card.Root>
  );
}
