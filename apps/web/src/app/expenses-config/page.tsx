import { CategoriesList, PaymentMethodsList } from "@/components/containers";
import { HStack, Stack, VStack } from "@chakra-ui/react";

export default function ExpensesConfig() {
  return (
    <Stack
      flexDirection={{ sm: "column", md: "row" }}
      width="full"
      alignItems="flex-start"
      gap={8}
    >
      <PaymentMethodsList />
      <CategoriesList />
    </Stack>
  );
}
