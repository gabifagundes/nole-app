import type { inferRouterInputs, inferRouterOutputs } from "@trpc/server";
import { protectedProcedure, publicProcedure, router } from "../index";
import { paymentMethodsRouter } from "./paymentMethods";
import { todoRouter } from "./todo";
import { CategoriesRouter } from "./category";

export const appRouter = router({
  healthCheck: publicProcedure.query(() => {
    return "OK";
  }),
  privateData: protectedProcedure.query(({ ctx }) => {
    return {
      message: "This is private",
      user: ctx.session.user,
    };
  }),
  todo: todoRouter,
  paymentMethods: paymentMethodsRouter,
  categories: CategoriesRouter,
});

export type AppRouter = typeof appRouter;
export type RouterInput = inferRouterInputs<AppRouter>;
export type RouterOutput = inferRouterOutputs<AppRouter>;
export type Pagination = {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};
