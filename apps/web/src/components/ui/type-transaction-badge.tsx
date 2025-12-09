"use client";

import { Badge } from "@chakra-ui/react";
import type { TransactionType } from "@nole-app/api/routers/category";
import { ArrowDown, ArrowUp } from "lucide-react";

const TypeTransactionBadge = ({ type }: { type: TransactionType }) => {
  if (type === "INCOME") {
    return (
      <Badge colorPalette="green">
        <ArrowUp size={14} /> income
      </Badge>
    );
  }
  return (
    <Badge colorPalette="red">
      <ArrowDown size={14} />
      expense
    </Badge>
  );
};

export default TypeTransactionBadge;
