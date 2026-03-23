import { Box, Flex } from "@chakra-ui/react";
import { ModeToggle } from "../mode-toggle";
import UserMenu from "../user-menu";
export default function Header() {
  return (
    <Box as="header" borderBottomWidth="1px" h={14} border={0}>
      <Flex h="full" align="center" justify="flex-end" px={4} gap={3}>
        <ModeToggle />
        <UserMenu />
      </Flex>
    </Box>
  );
}
