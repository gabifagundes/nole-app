"use client";

import { LuFilePen, LuTrash2 } from "react-icons/lu";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { trpc } from "@/utils/trpc";
import { Button, Card, Spinner, Table, Text } from "@chakra-ui/react";
import PaymentMethodForm from "./form";
import type {
  PaymentMethods,
  UpdatePaymentMethod,
} from "@nole-app/api/routers/paymentMethods";
import { is } from "zod/v4/locales";

export default function PaymentMethodsList({
  data,
  onUpdate,
  onDelete,
  isLoading,
}: {
  data: PaymentMethods | undefined;
  onUpdate: (paymentMethod: UpdatePaymentMethod) => void;
  onDelete: (paymentMethod: UpdatePaymentMethod) => void;
  isLoading: boolean;
}) {
  return (
    <Table.Root size="sm" variant="outline">
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Name</Table.ColumnHeader>
          <Table.ColumnHeader textAlign="end">Actions</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {data?.paymentMethods.map((item) => (
          <Table.Row key={item.id}>
            <Table.Cell>{item.name}</Table.Cell>
            <Table.Cell textAlign="end">
              <PaymentMethodForm
                onSubmit={(method) => onUpdate({ ...method, id: item.id })}
                isLoading={isLoading}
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
                loading={isLoading}
                onClick={() => {
                  onDelete(item);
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
