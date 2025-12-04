"use client";
import {
  Box,
  Container,
  Flex,
  HStack,
  Link,
  Separator,
} from "@chakra-ui/react";
import NextLink from "next/link";
import { ModeToggle } from "./mode-toggle";
import UserMenu from "./user-menu";

export default function Header() {
  const links = [
    { to: "/", label: "Home" },
    { to: "/dashboard", label: "Dashboard" },
    { to: "/todos", label: "Todos" },
  ] as const;

  return (
    <Box as="header" borderBottomWidth="1px">
      <Container fluid py={3}>
        <Flex justify="space-between" align="center">
          {/* Navigation Links */}
          <HStack as="nav">
            {links.map(({ to, label }) => (
              <Link key={to} asChild fontSize="lg" fontWeight="medium">
                <NextLink href={to}>{label}</NextLink>
              </Link>
            ))}
          </HStack>

          {/* Right Actions */}
          <HStack>
            <ModeToggle />
            <UserMenu />
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
}
