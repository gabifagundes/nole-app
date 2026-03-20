"use client";

import type { routes } from "@/utils/routes";
import {
  Box,
  Button,
  ButtonGroup,
  Flex,
  Splitter,
  useBreakpointValue,
} from "@chakra-ui/react";
import { DynamicIcon, type IconName } from "lucide-react/dynamic";
import NextLink from "next/link";
import { useState } from "react";
import { ModeToggle } from "./mode-toggle";
import UserMenu from "./user-menu";

export const privateRoutesMenu: {
  to: routes;
  label: string;
  icon: IconName;
}[] = [
  { to: "/dashboard", label: "Dashboard", icon: "chart-area" },
  { to: "/expenses-config", label: "Configuration", icon: "landmark" },
];

export default function LoggedInArea({
  children,
}: {
  children: React.ReactNode;
}) {
  const isMobile = useBreakpointValue({ base: true, md: false }) ?? false;

  const [desktopSizes, setDesktopSizes] = useState([24, 76]);
  const [mobileSizes, setMobileSizes] = useState([72, 28]);

  const currentSizes = isMobile ? mobileSizes : desktopSizes;

  const handleResize = (nextSize: number[]) => {
    if (isMobile) {
      setMobileSizes(nextSize);
      return;
    }

    setDesktopSizes(nextSize);
  };

  const mainContent = (
    <Flex direction="column" h="full" minH="0">
      <Box as="header" borderBottomWidth="1px" h={14}>
        <Flex h="full" align="center" justify="flex-end" px={4} gap={3}>
          <ModeToggle />
          <UserMenu />
        </Flex>
      </Box>
      <Box flex="1" minH="0" overflow="auto" p={{ base: 3, md: 4 }}>
        {children}
      </Box>
    </Flex>
  );

  if (isMobile)
    return (
      <Box
        h="100dvh"
        minH="0"
        overflow="hidden"
        display="flex"
        flexDirection="column"
      >
        <Box flex="1" minH="0">
          {mainContent}
        </Box>
        <Box as="footer" borderTopWidth="1px" p={2} flexShrink={0}>
          <ButtonGroup width="full">
            {privateRoutesMenu.map(({ to, label, icon }) => {
              return (
                <Button display="flex" flex="1" asChild>
                  <NextLink href={to}>
                    <DynamicIcon name={icon} />
                    {label}
                  </NextLink>
                </Button>
              );
            })}
          </ButtonGroup>
        </Box>
      </Box>
    );

  return (
    <Box h="100dvh" minH="0" overflow="hidden">
      <Splitter.Root
        hidden={isMobile}
        orientation="horizontal"
        panels={[{ id: "menu" }, { id: "content" }]}
        size={currentSizes}
        onResize={(details) => handleResize(details.size)}
        h="full"
      >
        <>
          <Splitter.Panel id="menu" minW="28" maxWidth="48">
            <Flex h="full" direction="column" justifyContent="space-between">
              <Flex
                h="16"
                px="4"
                align="center"
                borderBottomWidth="1px"
                fontWeight="semibold"
              >
                Logo
              </Flex>

              <Flex
                as="nav"
                direction="column"
                gap="1"
                px="2"
                py="3"
                height="full"
              >
                {privateRoutesMenu.map(({ to, label, icon }) => {
                  return (
                    <Button
                      key={to}
                      variant="ghost"
                      flexWrap="wrap"
                      h="fit-content"
                      p={2}
                      asChild
                    >
                      <NextLink href={to}>
                        <DynamicIcon name={icon} size={14} />
                        {label}
                      </NextLink>
                    </Button>
                  );
                })}
              </Flex>
            </Flex>
          </Splitter.Panel>
          <Splitter.ResizeTrigger id="menu:content" />
          <Splitter.Panel id="content">{mainContent}</Splitter.Panel>
        </>
      </Splitter.Root>
    </Box>
  );
}
