import { TRPCError } from "@trpc/server";
import z from "zod";
import prisma from "@nole-app/db";
import { protectedProcedure, router } from "../index";
import type { Pagination, RouterInput, RouterOutput } from ".";

export const paymentMethodsRouter = router({
  getAll: protectedProcedure
    .input(
      z
        .object({
          page: z.number().min(1).default(1),
          pageSize: z.number().min(1).max(100).default(10),
          search: z.string().optional(),
        })
        .optional()
    )
    .query(async ({ input }) => {
      const { page = 1, pageSize = 10, search } = input || {};
      const skip = (page - 1) * pageSize;

      const [paymentMethods, total] = await Promise.all([
        prisma.paymentMethod.findMany({
          where: {
            name: { contains: search, mode: "insensitive" },
          },
          orderBy: { name: "asc" },
          skip,
          take: pageSize,
        }),
        prisma.paymentMethod.count({
          where: { name: { contains: search, mode: "insensitive" } },
        }),
      ]);

      const pagination: Pagination = {
        total,
        page,
        pageSize,
        totalPages: Math.ceil(total / pageSize),
      };

      return {
        paymentMethods,
        pagination,
      };
    }),

  getById: protectedProcedure
    .input(z.object({ id: z.number() }))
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
    .input(z.object({ id: z.number(), name: z.string().min(1) }))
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
    .input(z.object({ id: z.number() }))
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

export type PaymentMethods = RouterOutput["paymentMethods"]["getAll"];
export type PaymentMethod = RouterOutput["paymentMethods"]["getById"];
export type CreatePaymentMethod = RouterInput["paymentMethods"]["create"];
export type UpdatePaymentMethod = RouterInput["paymentMethods"]["update"];
