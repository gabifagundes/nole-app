import { authClient } from "@/lib/auth-client";
import { useSession } from "@/lib/use-session";
import { useRouter } from "next/navigation";
import { Button, Menu, Portal, Skeleton } from "@chakra-ui/react";

export default function UserMenu() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  if (isPending) {
    return <Skeleton />;
  }

  if (!session) return;

  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button variant="outline" size="sm" loading={isPending}>
          {session.user.user_metadata?.name ?? session.user.email}
        </Button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.ItemGroup>
              <Menu.ItemGroupLabel>{session.user.email}</Menu.ItemGroupLabel>
              <Menu.Item
                value="delete"
                color="fg.error"
                _hover={{ bg: "bg.error", color: "fg.error" }}
                onClick={() => {
                  authClient.auth.signOut().then(() => router.push("/"));
                }}
              >
                Sign Out
              </Menu.Item>
            </Menu.ItemGroup>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
}
