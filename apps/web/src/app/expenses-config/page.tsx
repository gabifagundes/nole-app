"use client";

import { Stack } from "@chakra-ui/react";
import Categories from "./categories";
import PaymentMethods from "./payments-methods";

export default function ExpensesConfig() {
  return (
    <Stack
      flexDirection={{ sm: "column", md: "row" }}
      width="full"
      alignItems="flex-start"
      gap={8}
    >
      <PaymentMethods />
      <Categories />
    </Stack>
  );
}
