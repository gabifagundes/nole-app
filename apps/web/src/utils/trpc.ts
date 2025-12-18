import { QueryCache, QueryClient } from "@tanstack/react-query";
import { toaster } from "@/components/ui/toaster";
import type { AppRouter } from "@nole-app/api";

import { createTRPCReact } from "@trpc/react-query";
import type { inferRouterOutputs } from "@trpc/server";

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error) => {
      toaster.error({
        title: error.message,
        action: {
          label: "retry",
          onClick: () => {
            queryClient.invalidateQueries();
          },
        },
      });
    },
  }),
});

export const trpc = createTRPCReact<AppRouter>();

export type Todos = inferRouterOutputs<AppRouter>["todo"]["toggle"];
export type Category = NonNullable<
  inferRouterOutputs<AppRouter>["categories"]["getById"]
>;
export type Categories = inferRouterOutputs<AppRouter>["categories"]["getAll"];
export type CreateCategories = Omit<
  inferRouterOutputs<AppRouter>["categories"]["create"],
  "id" | "createdAt" | "updatedAt" | "userId"
>;

export type UpdateCategories = Omit<
  inferRouterOutputs<AppRouter>["categories"]["update"],
  "createdAt" | "updatedAt" | "userId"
>;

export enum TransactionType {
  EXPENSE = "EXPENSE",
  INCOME = "INCOME",
}

export type PaymentMethod = NonNullable<
  inferRouterOutputs<AppRouter>["paymentMethods"]["getById"]
>;
export type PaymentMethods =
  inferRouterOutputs<AppRouter>["paymentMethods"]["getAll"];
export type CreatePaymentMethods = Omit<
  inferRouterOutputs<AppRouter>["paymentMethods"]["create"],
  "id" | "createdAt" | "updatedAt" | "userId"
>;

export type UpdatePaymentMethods = Omit<
  inferRouterOutputs<AppRouter>["paymentMethods"]["update"],
  "createdAt" | "updatedAt" | "userId"
>;
