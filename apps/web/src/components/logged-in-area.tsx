"use client";

import { Container } from "@chakra-ui/react";

export default function LoggedInArea({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Container fluid py={6}>
      {children}
    </Container>
  );
}
