"use client";
import { trpc } from "@/utils/trpc";
import { useState } from "react";
import { CategoriesList } from "@/components/containers";
import { CategoriesListLoading } from "@/components/containers/categories/list";
import { Button, Card, Text, VStack } from "@chakra-ui/react";
import Pagination from "@/components/ui/pagination";
import { useDrawer } from "@/components/drawer-content";

const DEFAULT_PAGE_SIZE = 10;

export default function Categories() {
  const { open } = useDrawer();
  const [page, setPage] = useState(1);
  const [pageSize] = useState(DEFAULT_PAGE_SIZE);
  const [search] = useState("");
  const { data } = trpc.categories.getAll.useQuery({ page, pageSize, search });

  return (
    <Card.Root width="100%">
      <Card.Header
        display="flex"
        flexDirection="row"
        alignItems="center"
        justifyContent="space-between"
        flexWrap="wrap"
      >
        <Text fontSize="lg" fontWeight="bold">
          Categories
        </Text>
        <Button size="sm" variant="solid" onClick={() => open("category")}>
          <Text hideBelow="sm">Add Category</Text>
          <Text hideFrom="sm">+</Text>
        </Button>
      </Card.Header>
      <Card.Body>
        {!data ? (
          <CategoriesListLoading />
        ) : (
          <VStack>
            <CategoriesList data={data} />
            <Pagination
              pagination={data.pagination}
              onChange={(page) => setPage(page)}
            />
          </VStack>
        )}
      </Card.Body>
    </Card.Root>
  );
}
