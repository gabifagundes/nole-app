"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { trpc } from "@/utils/trpc";
import { useState } from "react";
import { PaymentMethodForm, PaymentMethodsList } from "@/components/containers";
import { CategoriesListLoading } from "@/components/containers/categories/list";
import { Button, Card, Text, VStack } from "@chakra-ui/react";
import Pagination from "@/components/ui/pagination";

const DEFAULT_PAGE_SIZE = 10;

export default function PaymentsMethods() {
  const [page, setPage] = useState(1);
  const [pageSize] = useState(DEFAULT_PAGE_SIZE);
  const [search, setSearch] = useState("");
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery(
    trpc.paymentMethods.getAll.queryOptions()
  );

  const updateMutation = useMutation(
    trpc.paymentMethods.update.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [["paymentMethods", "getAll"]],
        });
      },
    })
  );

  const createMutation = useMutation(
    trpc.paymentMethods.create.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [["paymentMethods", "getAll"]],
        });
      },
    })
  );

  const deleteMutation = useMutation(
    trpc.paymentMethods.delete.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [["paymentMethods", "getAll"]],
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
          Payment Methods
        </Text>
        <PaymentMethodForm
          onSubmit={(values) => {
            createMutation.mutate(values);
          }}
          isLoading={createMutation.isPending}
          trigger={
            <Button size="sm" variant="solid">
              <Text hideBelow="sm">Add Payment Method</Text>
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
            <PaymentMethodsList
              data={data}
              onUpdate={(values) => updateMutation.mutate(values)}
              onDelete={(values) => deleteMutation.mutate(values)}
              isLoading={updateMutation.isPending || deleteMutation.isPending}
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
