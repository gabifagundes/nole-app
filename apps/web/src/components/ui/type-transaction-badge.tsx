"use client";

import { Badge } from "@chakra-ui/react";
import type { TransactionType } from "@nole-app/api/routers/category";
import { IconApp } from "./icons-selector";

const TypeTransactionBadge = ({ type }: { type: TransactionType }) => {
  if (type === "INCOME") {
    return (
      <Badge variant="surface" colorPalette="bg" color="green.600">
        <IconApp name="arrow-up" color="green.600" />
        income
      </Badge>
    );
  }
  return (
    <Badge variant="surface" colorPalette="bg" color="red.500">
      <IconApp name="arrow-down" color="red.500" />
      expense
    </Badge>
  );
};

export default TypeTransactionBadge;
