"use client";

import { Box, Theme } from "@chakra-ui/react";
import LoggedInArea from "./logged-in-area";
import { usePathname } from "next/navigation";
import { protectedRoutes } from "@/utils/routes";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isProtectedRoute = protectedRoutes.includes(pathname);

  return (
    <Theme colorPalette="teal">
      {isProtectedRoute ? (
        <LoggedInArea>{children}</LoggedInArea>
      ) : (
        <Box p={4}>{children}</Box>
      )}
    </Theme>
  );
}
