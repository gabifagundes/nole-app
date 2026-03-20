"use client";

import { Box, Theme } from "@chakra-ui/react";
import LoggedInArea from "./logged-in-area";
import { usePathname } from "next/navigation";
import { protectedRoutes } from "@/utils/routes";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isProtectedRoute = protectedRoutes.includes(pathname);

  return (
    <Box minH="100vh" bg="bg" color="fg">
      <Theme colorPalette="cyan">
        {isProtectedRoute ? <LoggedInArea>{children}</LoggedInArea> : children}
      </Theme>
    </Box>
  );
}
