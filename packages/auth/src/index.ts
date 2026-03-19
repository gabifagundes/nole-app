import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "@nole-app/db";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "user",
      },
      lang: {
        type: "string",
        required: false,
        defaultValue: "en",
      },
    },
  },
  session: {
    expiresIn: 60 * 60 * 3, // 3 hours
    updateAge: 60 * 60 * 2, // 1 day (every 1 day the session expiration is updated)
  },
  plugins: [],
  trustedOrigins: [process.env.NEXT_PUBLIC_APP_URL || ""],
  emailAndPassword: {
    enabled: true,
  },
  databaseHooks: {},
});

export type Session = typeof auth.$Infer.Session.session & {
  user: typeof auth.$Infer.Session.user;
};
export type User = typeof auth.$Infer.Session.user;
