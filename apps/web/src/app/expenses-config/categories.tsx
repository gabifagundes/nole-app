"use client";
import { authClient } from "@/lib/auth-client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { trpc } from "@/utils/trpc";
import { useState } from "react";
import { CategoriesForm, CategoriesList } from "@/components/containers";
import { CategoriesListLoading } from "@/components/containers/categories/list";
import { Button, Card, Text, VStack } from "@chakra-ui/react";
import PaginationComponent from "@/components/ui/pagination";
import Pagination from "@/components/ui/pagination";

const DEFAULT_PAGE_SIZE = 10;

export default function Categories() {
  const [page, setPage] = useState(1);
  const [pageSize] = useState(DEFAULT_PAGE_SIZE);
  const [search, setSearch] = useState("");
  const queryClient = useQueryClient();
  const { data } = useQuery(
    trpc.categories.getAll.queryOptions({ page, pageSize, search })
  );

  const updateMutation = useMutation(
    trpc.categories.update.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [["categories", "getAll"]],
        });
      },
    })
  );

  const createMutation = useMutation(
    trpc.categories.create.mutationOptions({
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
          onSubmit={(values) => {
            createMutation.mutate(values);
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
              onUpdate={(values) => updateMutation.mutate(values)}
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
