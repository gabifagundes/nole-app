"use client";

import type { routes } from "@/utils/routes";
import {
  Box,
  Button,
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

  return (
    <Box h="100dvh" minH="0" overflow="hidden">
      <Splitter.Root
        orientation="horizontal"
        panels={[{ id: "menu" }, { id: "content" }]}
        size={currentSizes}
        onResize={(details) => handleResize(details.size)}
        h="full"
      >
        <>
          <Splitter.Panel id="menu" minW="28" maxWidth="48">
            <Flex
              h="full"
              direction="column"
              justifyContent="space-between"
              borderRightWidth={{ base: "0", md: "1px" }}
            >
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
                <>
                  {privateRoutesMenu.map(({ to, label, icon }) => {
                    return (
                      <Button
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
                </>
              </Flex>
              <Flex
                p={3}
                justifyContent="space-between"
                flexWrap="wrap"
                gap={3}
              >
                <UserMenu />
                <ModeToggle />
              </Flex>
            </Flex>
          </Splitter.Panel>
          <Splitter.ResizeTrigger id="menu:content" />
          <Splitter.Panel id="content">
            <Box h="full" overflow="auto" p={{ base: 3, md: 4 }}>
              {children}
            </Box>
          </Splitter.Panel>
        </>
      </Splitter.Root>
    </Box>
  );
}
