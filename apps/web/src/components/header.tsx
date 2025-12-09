"use client";

import { Box, Container, Flex, HStack, Link } from "@chakra-ui/react";
import NextLink from "next/link";
import { ModeToggle } from "./mode-toggle";
import UserMenu from "./user-menu";
import { authClient } from "@/lib/auth-client";

export default function Header() {
  const { data: session } = authClient.useSession();

  const publicLinks = [{ to: "/", label: "Home" }] as const;

  const privateLinks = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/todos", label: "Todos" },
    { to: "/expenses-config", label: "Expenses Configuration" },
  ] as const;

  return (
    <Box as="header" borderBottomWidth="1px">
      <Container fluid py={3}>
        <Flex justify="space-between" align="center">
          <HStack as="nav" gap={6}>
            {publicLinks.map(({ to, label }) => (
              <Link key={to} asChild fontSize="md" fontWeight="medium">
                <NextLink href={to}>{label}</NextLink>
              </Link>
            ))}

            {session?.user &&
              privateLinks.map(({ to, label }) => (
                <Link key={to} asChild fontSize="md" fontWeight="medium">
                  <NextLink href={to}>{label}</NextLink>
                </Link>
              ))}
          </HStack>

          <HStack gap={2}>
            <ModeToggle />
            <UserMenu />
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
}
