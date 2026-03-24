"use client";

import type { Route } from "next";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CloseButton, Drawer, Portal } from "@chakra-ui/react";
import { CategoriesForm } from "./containers";

function parseDrawerParam(value: string): { name: string; id?: number } {
  const drawerName = value.lastIndexOf("-");
  if (drawerName === -1) return { name: value };
  const id = Number(value.slice(drawerName + 1));
  const name = value.slice(0, drawerName);

  return { name, id };
}

export function useDrawer() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const open = (name: string, id?: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("drawer", id ? `${name}-${id}` : name);
    router.push(`${pathname}?${params.toString()}` as Route);
  };

  const close = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("drawer");
    router.replace(`${pathname}?${params.toString()}` as Route);
  };

  return { open, close };
}

export default function DrawerContent() {
  const searchParams = useSearchParams();
  const { close } = useDrawer();

  const drawerParam = searchParams.get("drawer");
  const { name, id } = drawerParam
    ? parseDrawerParam(drawerParam)
    : { name: "" };

  let title;
  let content;

  if (name === "category") {
    title = "Category";
    content = <CategoriesForm id={id} onSuccess={close} />;
  }

  return (
    <Drawer.Root
      open={!!drawerParam}
      onOpenChange={({ open }) => {
        if (!open) close();
      }}
      closeOnEscape
    >
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Drawer.CloseTrigger>
            <Drawer.Header>{title}</Drawer.Header>
            <Drawer.Body>{content}</Drawer.Body>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  );
}
