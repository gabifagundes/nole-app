"use client";

import { Box, Theme } from "@chakra-ui/react";
import LoggedInArea from "./logged-in-area";
import { usePathname } from "next/navigation";
import Header from "./ui/header";
import { useSession } from "@/lib/use-session";
import { protectedRoutes, publicRoutes } from "@/utils/routes";
import DrawerContent from "./drawer-content";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const pathname = usePathname();
  const unknownRoute =
    !publicRoutes.includes(pathname) && !protectedRoutes.includes(pathname);

  return (
    <Theme colorPalette="teal">
      {session?.access_token && !unknownRoute ? (
        <>
          <LoggedInArea>{children}</LoggedInArea>
          <DrawerContent />
        </>
      ) : (
        <>
          <Header />
          <Box p={4}>{children}</Box>
        </>
      )}
    </Theme>
  );
}
