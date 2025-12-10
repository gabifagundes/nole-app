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
import type {
  Categories,
  CreateCategories,
  UpdateCategories,
} from "@nole-app/api/routers/category";

const DEFAULT_PAGE_SIZE = 10;

export function CategoriesListLoading() {
  const rows = Array.from({ length: DEFAULT_PAGE_SIZE });
  return (
    <Table.Root size="sm" variant="outline">
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Name</Table.ColumnHeader>
          <Table.ColumnHeader>Type</Table.ColumnHeader>
          <Table.ColumnHeader>Budget</Table.ColumnHeader>
          <Table.ColumnHeader textAlign="center">Actions</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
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
      </Table.Body>
    </Table.Root>
  );
}

export default function CategoriesList({
  data,
  onUpdate,
  isLoading,
}: {
  data: Categories | undefined;
  onUpdate: (category: UpdateCategories) => void;
  isLoading: boolean;
}) {
  const [page, setPage] = useState(1);
  const [pageSize] = useState(DEFAULT_PAGE_SIZE);
  const [search, setSearch] = useState("");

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

  if (!data?.categories)
    return <Text>No categories found. Please add one.</Text>;
  return (
    <Table.Root size="sm" variant="outline">
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Name</Table.ColumnHeader>
          <Table.ColumnHeader>Type</Table.ColumnHeader>
          <Table.ColumnHeader>Budget</Table.ColumnHeader>
          <Table.ColumnHeader textAlign="center">Actions</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>

      <Table.Body>
        {data?.categories.map((category) => (
          <Table.Row key={category.id}>
            <Table.Cell align="center">
              <Badge
                variant="surface"
                size="sm"
                colorPalette={category.color ?? "current"}
              >
                {category.icon && iconList[category.icon]}
                {category.name}
              </Badge>
            </Table.Cell>
            <Table.Cell align="center">
              <TypeTransactionBadge type={category.type} />
            </Table.Cell>
            <Table.Cell align="center">R$ {category.budget}</Table.Cell>
            <Table.Cell textAlign="center">
              <CategoriesForm
                category={category}
                onSubmit={(values) => onUpdate({ ...values, id: category.id })}
                isLoading={isLoading}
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
                  deleteMutation.variables?.id === category.id &&
                  deleteMutation.isPending
                }
                onClick={() => {
                  deleteMutation.mutate({ id: category.id });
                }}
              >
                <LuTrash2 />
              </Button>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
}
