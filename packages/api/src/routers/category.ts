import { TRPCError } from "@trpc/server";
import z from "zod";
import prisma, { TransactionType } from "@nole-app/db";
import { protectedProcedure, router } from "../index";
import type { Pagination } from ".";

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
      const category = await prisma.category.findUnique({
        where: { id: input.id },
      });

      return category || undefined;
    }),

  create: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1),
        icon: z.string().nullable(),
        budget: z.number().nullable(),
        color: z.string().nullable(),
        type: z.enum(TransactionType),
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
        icon: z.string().nullable(),
        budget: z.number().nullable(),
        color: z.string().nullable(),
        type: z.enum(TransactionType),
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

export { TransactionType };
