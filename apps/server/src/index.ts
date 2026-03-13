import "dotenv/config";
import { trpcServer } from "@hono/trpc-server";
import { createContext } from "@nole-app/api/context";
import { appRouter } from "@nole-app/api/routers/index";
import { auth } from "@nole-app/auth";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { serve } from "@hono/node-server";

const app = new Hono();

app.use(logger());
app.use(
  "/*",
  cors({
    origin: process.env.NEXT_PUBLIC_APP_URL || "",
    allowMethods: ["GET", "POST", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);

app.on(["POST", "GET"], "/api/auth/*", (c) => auth.handler(c.req.raw));

app.use(
  "/api/trpc/*",
  trpcServer({
    router: appRouter,
    createContext: (_opts, context) => {
      return createContext({ context });
    },
  }),
);

app.get("/", (c) => {
  return c.text("OK");
});

serve(
  {
    fetch: app.fetch,
    port: process.env.PORT ? Number(process.env.PORT) : 3002,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
