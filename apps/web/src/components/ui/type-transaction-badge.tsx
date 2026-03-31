"use client";

import { Tag } from "@chakra-ui/react";
import type { TransactionType } from "@nole-app/api/routers/category";
import { DynamicIcon } from "lucide-react/dynamic";

const TypeTransactionBadge = ({ type }: { type: TransactionType }) => {

  return (
    <Tag.Root variant="surface" colorPalette="bg" color={type=== 'EXPENSE' ? "red.600" : "green.600"} width="fit-content">
      <Tag.StartElement color={type=== 'EXPENSE' ? "red.600" : "green.600"}>
        <DynamicIcon name={type=== 'EXPENSE' ? "arrow-down" : "arrow-up"} size={14} />
      </Tag.StartElement>
      <Tag.Label>{type=== 'EXPENSE' ? 'expense' : 'income'}</Tag.Label>
   </Tag.Root>


  );
};

export default TypeTransactionBadge;
