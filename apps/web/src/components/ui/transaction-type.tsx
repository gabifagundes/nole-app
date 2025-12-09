import { SegmentGroup } from "@chakra-ui/react";
import React from "react";

enum TransactionType {
  EXPENSE = "EXPENSE",
  INCOME = "INCOME",
}

type TransactionTypeFieldProps = {
  value: TransactionType;
  onChange: (value: TransactionType) => void;
};

const TransactionTypeField: React.FC<TransactionTypeFieldProps> = ({
  value = "EXPENSE",
  onChange,
}) => {
  const transactionTypes = [
    { value: "EXPENSE", label: "Expense" },
    { value: "INCOME", label: "Income" },
  ];
  return (
    <SegmentGroup.Root
      value={value}
      onValueChange={(e) => e.value && onChange(e.value as TransactionType)}
    >
      <SegmentGroup.Indicator />
      <SegmentGroup.Items items={transactionTypes} />
    </SegmentGroup.Root>
  );
};

export default TransactionTypeField;
