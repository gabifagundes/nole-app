import { SegmentGroup } from "@chakra-ui/react";
import React from "react";

enum TransactionType {
  EXPENSE = "EXPENSE",
  INCOME = "INCOME",
}

type TransactionTypeFieldProps = {
  value: typeof TransactionType;
  onChange: (value: TransactionType) => void;
};

const TransactionTypeField: React.FC<TransactionTypeFieldProps> = ({
  value = TransactionType.EXPENSE,
  onChange,
}) => {
  const transactionTypes = [TransactionType.EXPENSE, TransactionType.INCOME];
  return (
    <SegmentGroup.Root
      value={String(value)}
      onValueChange={(e) => e.value && onChange(e.value as TransactionType)}
    >
      <SegmentGroup.Indicator />
      <SegmentGroup.Items items={transactionTypes} />
    </SegmentGroup.Root>
  );
};

export default TransactionTypeField;
