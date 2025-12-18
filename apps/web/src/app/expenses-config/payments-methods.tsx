"use client";
import { useQueryClient } from "@tanstack/react-query";
import { trpc } from "@/utils/trpc";
import { PaymentMethodForm, PaymentMethodsList } from "@/components/containers";
import { CategoriesListLoading } from "@/components/containers/categories/list";
import { Button, Card, Text, VStack } from "@chakra-ui/react";

export default function PaymentsMethods() {
  const queryClient = useQueryClient();
  const { data } = trpc.paymentMethods.getAll.useQuery();

  const updateMutation = trpc.paymentMethods.update.useMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [["paymentMethods", "getAll"]],
      });
    },
  });

  const createMutation = trpc.paymentMethods.create.useMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [["paymentMethods", "getAll"]],
      });
    },
  });

  const deleteMutation = trpc.paymentMethods.delete.useMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [["paymentMethods", "getAll"]],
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
              onUpdate={({ id, name }) => updateMutation.mutate({ id, name })}
              onDelete={({ id }) => deleteMutation.mutate({ id })}
              isLoading={updateMutation.isPending || deleteMutation.isPending}
            />
          </VStack>
        )}
      </Card.Body>
    </Card.Root>
  );
}
