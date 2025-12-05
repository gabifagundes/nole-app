import { TRPCError } from "@trpc/server";
import z from "zod";
import prisma from "@nole-app/db";
import { protectedProcedure, router } from "../index";
import type { RouterInput, RouterOutput } from ".";

export const paymentMethodsRouter = router({
  getAll: protectedProcedure.query(async () => {
    return await prisma.paymentMethod.findMany({
      orderBy: {
        id: "asc",
      },
    });
  }),

  getById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      return await prisma.paymentMethod.findUnique({
        where: { id: input.id },
      });
    }),

  create: protectedProcedure
    .input(z.object({ name: z.string().min(1) }))
    .mutation(async ({ input, ctx }) => {
      return await prisma.paymentMethod.create({
        data: {
          name: input.name,
          userId: ctx.session.user.id,
        },
      });
    }),

  update: protectedProcedure
    .input(z.object({ id: z.string(), name: z.string().min(1) }))
    .mutation(async ({ input, ctx }) => {
      return await prisma.paymentMethod.update({
        where: { id: input.id },
        data: {
          name: input.name,
          userId: ctx.session.user.id,
        },
      });
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input }) => {
      try {
        return await prisma.paymentMethod.delete({
          where: { id: input.id },
        });
      } catch (error) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Todo not found",
        });
      }
    }),
});

export type PaymentMethods = RouterOutput["paymentMethods"]["getById"];
