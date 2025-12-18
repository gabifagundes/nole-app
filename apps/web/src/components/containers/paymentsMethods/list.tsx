"use client";

import { LuFilePen, LuTrash2 } from "react-icons/lu";

import { Button, Table } from "@chakra-ui/react";
import PaymentMethodForm from "./form";
import type {
  PaymentMethod,
  PaymentMethods,
  UpdatePaymentMethods,
} from "@/utils/trpc";

export default function PaymentMethodsList({
  data,
  onUpdate,
  onDelete,
  isLoading,
}: {
  data: PaymentMethods | undefined;
  onUpdate: (paymentMethod: UpdatePaymentMethods) => void;
  onDelete: (paymentMethod: UpdatePaymentMethods) => void;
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
        {data?.paymentMethods.map((item: PaymentMethod) => (
          <Table.Row key={item.id}>
            <Table.Cell>{item.name}</Table.Cell>
            <Table.Cell textAlign="end">
              <PaymentMethodForm
                onSubmit={(method) =>
                  onUpdate({ ...method, id: item.id, image: null })
                }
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
