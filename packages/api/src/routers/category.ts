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
          include: {
            userPreferences: {
              where: { userId: ctx.session.user.id },
              select: { budget: true },
              take: 1,
            },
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
        categories: categories.map((category) => ({
          id: category.id,
          name: category.name,
          color: category.color,
          icon: category.icon,
          userId: category.userId,
          type: category.type,
          budget: category.userPreferences[0]?.budget ?? null,
          createdAt: category.createdAt,
          updatedAt: category.updatedAt,
          isOwnedByCurrentUser: category.userId === ctx.session.user.id,
        })),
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
        include: {
          userPreferences: {
            where: { userId: ctx.session.user.id },
            select: { budget: true },
            take: 1,
          },
        },
      });

      return category
        ? {
            id: category.id,
            name: category.name,
            color: category.color,
            icon: category.icon,
            userId: category.userId,
            type: category.type,
            budget: category.userPreferences[0]?.budget ?? null,
            createdAt: category.createdAt,
            updatedAt: category.updatedAt,
            isOwnedByCurrentUser: category.userId === ctx.session.user.id,
          }
        : undefined;
    }),

  create: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1),
        icon: z.string().nullable(),
        budget: z.number().nullable(),
        color: z.string().nullable(),
        type: z.enum(TransactionType),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      const { budget, ...categoryInput } = input;

      const createdCategory = await prisma.category.create({
        data: {
          ...categoryInput,
          userId: ctx.session.user.id,
        },
      });

      if (budget !== null) {
        await prisma.userCategoryPreference.upsert({
          where: {
            userId_categoryId: {
              userId: ctx.session.user.id,
              categoryId: createdCategory.id,
            },
          },
          update: { budget },
          create: {
            userId: ctx.session.user.id,
            categoryId: createdCategory.id,
            budget,
          },
        });
      }

      return {
        ...createdCategory,
        budget,
      };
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
        data: {
          name: input.name,
          icon: input.icon,
          color: input.color,
          type: input.type,
        },
      });

      if (input.budget !== null) {
        await prisma.userCategoryPreference.upsert({
          where: {
            userId_categoryId: {
              userId: ctx.session.user.id,
              categoryId: input.id,
            },
          },
          update: { budget: input.budget },
          create: {
            userId: ctx.session.user.id,
            categoryId: input.id,
            budget: input.budget,
          },
        });
      } else {
        await prisma.userCategoryPreference.deleteMany({
          where: {
            userId: ctx.session.user.id,
            categoryId: input.id,
          },
        });
      }

      return {
        ...updatedCategory,
        budget: input.budget,
      };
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
