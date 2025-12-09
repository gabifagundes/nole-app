import { TRPCError } from "@trpc/server";
import z from "zod";
import prisma, { TransactionType } from "@nole-app/db";
import { protectedProcedure, router } from "../index";
import type { RouterInput, RouterOutput } from ".";

export const CategoriesRouter = router({
  getAll: protectedProcedure.query(async () => {
    return await prisma.category.findMany({
      orderBy: {
        id: "asc",
      },
    });
  }),

  getById: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      return await prisma.category.findUnique({
        where: { id: input.id },
      });
    }),

  create: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1),
        icon: z.string().optional(),
        budget: z.number().optional(),
        color: z.string().optional(),
        type: z.nativeEnum(TransactionType),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return await prisma.category.create({
        data: {
          ...input,
          userId: ctx.session.user.id,
        },
      });
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        name: z.string().min(1),
        icon: z.string().optional(),
        budget: z.number().optional(),
        color: z.string().optional(),
        type: z.nativeEnum(TransactionType),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return await prisma.category.update({
        where: { id: input.id },
        data: {
          name: input.name,
          icon: input.icon,
          budget: input.budget,
          color: input.color,
          type: input.type,
          userId: ctx.session.user.id,
        },
      });
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      try {
        return await prisma.category.delete({
          where: { id: input.id },
        });
      } catch (error) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Category not found",
        });
      }
    }),
});

export type Categories = RouterOutput["categories"]["getById"];
export type CreateCategories = RouterInput["categories"]["create"];

export { TransactionType };
