"use client";

import { LuFilePen, LuTrash2 } from "react-icons/lu";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { trpc } from "@/utils/trpc";
import { Button, Card, Spinner, Table, Text } from "@chakra-ui/react";
import PaymentMethodForm from "./form";

export default function PaymentMethodsList() {
  const { data, isLoading } = useQuery(
    trpc.paymentMethods.getAll.queryOptions()
  );

  const queryClient = useQueryClient();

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
          trigger={
            <Button size="sm" variant="solid">
              <Text hideBelow="sm">Add Payment Method</Text>
              <Text hideFrom="sm">+</Text>
            </Button>
          }
        />
      </Card.Header>
      <Card.Body>
        {isLoading && <Spinner />}
        {data && data.length === 0 && (
          <Text>No payment methods found. Please add one.</Text>
        )}
        {data && data?.length > 0 && (
          <Table.Root size="sm" variant="outline">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader>Name</Table.ColumnHeader>
                <Table.ColumnHeader textAlign="end">Actions</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {data?.map((item) => (
                <Table.Row key={item.id}>
                  <Table.Cell>{item.name}</Table.Cell>
                  <Table.Cell textAlign="end">
                    <PaymentMethodForm
                      method={item}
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
