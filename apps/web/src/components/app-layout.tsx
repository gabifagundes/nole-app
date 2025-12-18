"use client";

import { Box, Container, Theme } from "@chakra-ui/react";
import Header from "./header";
// import { authClient } from "@/lib/auth-client";
// import { usePathname, useRouter } from "next/navigation";
// import { useEffect } from "react";

// function SessionWatcher({ children }: { children: React.ReactNode }) {
//   const router = useRouter();
//   const pathname = usePathname();
//   const { data: session, error } = authClient.useSession();

//   useEffect(() => {
//     const publicPaths = ["/", "/login"];
//     const isPublicPath = publicPaths.includes(pathname);

//     if ((error || !session) && !isPublicPath) {
//       router.push("/login");
//     }
//   }, [session, error, router, pathname]);

//   return <>{children}</>;
// }

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    // <SessionWatcher>
    <Box minH="100vh" bg="bg" color="fg">
      <Theme colorPalette="cyan">
        <Header />
        <Container fluid py={6}>
          {children}
        </Container>
      </Theme>
    </Box>
    // </SessionWatcher>
  );
}
