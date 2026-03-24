import { TRPCError } from "@trpc/server";
import z from "zod";
import { protectedProcedure, router } from "../index";
import type { Pagination } from ".";
import prisma, { TransactionType } from "@nole-app/db";

export const CategoriesRouter = router({
  getAll: protectedProcedure
    .input(
      z
        .object({
          page: z.number().min(1).default(1),
          pageSize: z.number().min(1).max(100).default(10),
          search: z.string().optional(),
        })
        .optional(),
    )
    .query(async ({ input, ctx }) => {
      const { page = 1, pageSize = 10, search } = input || {};
      const skip = (page - 1) * pageSize;

      const [categories, total] = await Promise.all([
        prisma.category.findMany({
          where: {
            OR: [{ userId: ctx.session.user.id }, { userId: null }],
            name: { contains: search, mode: "insensitive" },
          },
          orderBy: { name: "asc" },
          skip,
          take: pageSize,
        }),
        prisma.category.count({
          where: {
            OR: [{ userId: ctx.session.user.id }, { userId: null }],
            name: { contains: search, mode: "insensitive" },
          },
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
    .query(async ({ input, ctx }) => {
      const category = await prisma.category.findFirst({
        where: {
          id: input.id,
          OR: [{ userId: ctx.session.user.id }, { userId: null }],
        },
      });

      return category;
    }),

  create: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1),
        color: z.string().nullable(),
        icon: z.string().nullable(),

        type: z.enum(TransactionType),
      }),
    )
    .mutation(async ({ input: { type, ...input }, ctx }) => {
      console.log("ctx", ctx.session.user.id);
      const createdCategory = await prisma.category.create({
        data: {
          ...input,
          userId: ctx.session.user.id,
        },
      });

      return createdCategory;
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        name: z.string().min(1),
        icon: z.string().nullable(),
        color: z.string().nullable(),
        type: z.enum(TransactionType),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      const category = await prisma.category.findFirst({
        where: {
          id: input.id,
          userId: ctx.session.user.id,
        },
      });

      if (!category) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "You can only edit categories you created",
        });
      }

      const updatedCategory = await prisma.category.update({
        where: {
          id: input.id,
        },
        data: input,
      });

      return updatedCategory;
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input, ctx }) => {
      const category = await prisma.category.findFirst({
        where: {
          id: input.id,
          userId: ctx.session.user.id,
        },
      });

      if (!category) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "You can only delete categories you created",
        });
      }

      try {
        return await prisma.category.delete({
          where: {
            id: input.id,
          },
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
