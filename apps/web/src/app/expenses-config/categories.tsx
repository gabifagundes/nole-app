"use client";
import { useQueryClient } from "@tanstack/react-query";
import { trpc } from "@/utils/trpc";
import { useState } from "react";
import { CategoriesForm, CategoriesList } from "@/components/containers";
import { CategoriesListLoading } from "@/components/containers/categories/list";
import { Button, Card, Text, VStack } from "@chakra-ui/react";
import Pagination from "@/components/ui/pagination";

const DEFAULT_PAGE_SIZE = 10;

export default function Categories() {
  const [page, setPage] = useState(1);
  const [pageSize] = useState(DEFAULT_PAGE_SIZE);
  const [search] = useState("");
  const queryClient = useQueryClient();
  const { data } = trpc.categories.getAll.useQuery({ page, pageSize, search });

  const updateMutation = trpc.categories.update.useMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [["categories", "getAll"]],
      });
    },
  });

  const createMutation = trpc.categories.create.useMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [["categories", "getAll"]],
      });
    },
  });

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
          onSubmit={({ budget, color, name, icon, type }) => {
            createMutation.mutate({ budget, color, name, icon, type });
          }}
          isLoading={createMutation.isPending}
          trigger={
            <Button size="sm" variant="solid">
              <Text hideBelow="sm">Add Category</Text>
              <Text hideFrom="sm">+</Text>
            </Button>
          }
        />
      </Card.Header>
      <Card.Body>
        {!data ? (
          <CategoriesListLoading />
        ) : (
          <VStack>
            <CategoriesList
              data={data}
              onUpdate={({ budget, color, name, icon, type, id }) =>
                updateMutation.mutate({
                  budget,
                  color,
                  name,
                  icon,
                  type,
                  id,
                })
              }
              isLoading={updateMutation.isPending}
            />
            <Pagination
              pagination={data.pagination}
              onChange={(page) => setPage(page)}
            />
          </VStack>
        )}
      </Card.Body>
    </Card.Root>
  );
}
