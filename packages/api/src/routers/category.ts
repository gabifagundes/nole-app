import { TRPCError } from "@trpc/server";
import z from "zod";
import prisma, { TransactionType } from "@nole-app/db";
import { protectedProcedure, router } from "../index";
import type { Pagination, RouterInput, RouterOutput } from ".";

export const CategoriesRouter = router({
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

      const [categories, total] = await Promise.all([
        prisma.category.findMany({
          where: {
            name: { contains: search, mode: "insensitive" },
          },
          orderBy: { name: "asc" },
          skip,
          take: pageSize,
        }),
        prisma.category.count({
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
        categories,
        pagination,
      };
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

export type Category = RouterOutput["categories"]["getById"];
export type Categories = RouterOutput["categories"]["getAll"];
export type CreateCategories = RouterInput["categories"]["create"];
export type UpdateCategories = RouterInput["categories"]["update"];

export { TransactionType };
