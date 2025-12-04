"use client";

import { Box, Container, Theme, Toaster } from "@chakra-ui/react";
import Header from "./header";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Box minH="100vh" bg="bg" color="fg">
        <Theme colorPalette="cyan">
          <Header />
          <Container fluid py={6}>
            {children}
          </Container>
        </Theme>
      </Box>
    </>
  );
}
