"use client";

import { LuFilePen, LuTrash2 } from "react-icons/lu";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { trpc } from "@/utils/trpc";
import {
  Badge,
  Button,
  Card,
  HStack,
  Spinner,
  Table,
  Text,
} from "@chakra-ui/react";
import CategoriesForm from "./form";
import { iconList } from "@/components/ui/icons-selector";
import TypeTransactionBadge from "@/components/ui/type-transaction-badge";

export default function CategoriesList() {
  const { data, isLoading } = useQuery(trpc.categories.getAll.queryOptions());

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
        {isLoading && <Spinner />}
        {data && data.length === 0 && (
          <Text>No categories found. Please add one.</Text>
        )}
        {data && data?.length > 0 && (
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
              {data?.map((item) => (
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
        )}
      </Card.Body>
    </Card.Root>
  );
}
