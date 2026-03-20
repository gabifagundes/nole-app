"use client";

import { Box, Theme } from "@chakra-ui/react";
import { authClient } from "@/lib/auth-client";
import LoggedInArea from "./logged-in-area";
import { redirect, usePathname } from "next/navigation";
import { protectedRoutes } from "@/utils/routes";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isProtectedRoute = protectedRoutes.includes(pathname);
  const { data: session } = authClient.useSession();

  if (isProtectedRoute && !session?.user) {
    return redirect("/signin");
  }

  return (
    <Box minH="100vh" bg="bg" color="fg">
      <Theme colorPalette="cyan">
        {isProtectedRoute ? <LoggedInArea>{children}</LoggedInArea> : children}
      </Theme>
    </Box>
  );
}
