// import { Pagination } from '@chakra-ui/react'
import {
  ButtonGroup,
  IconButton,
  Pagination as ChakraPagination,
} from "@chakra-ui/react";
import type { Pagination as PaginationType } from "@nole-app/api/routers/index";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";

export default function Pagination({
  pagination,
  onChange,
}: {
  pagination: PaginationType;
  onChange: (page: number) => void;
}) {
  return (
    <ChakraPagination.Root
      count={pagination.total ?? 1}
      pageSize={pagination.pageSize}
      page={pagination.page}
      siblingCount={2}
      onPageChange={(e) => onChange(e.page)}
      colorPalette="gray"
    >
      <ButtonGroup variant="subtle" size="sm">
        <ChakraPagination.PrevTrigger asChild>
          <IconButton disabled={pagination.page === 1}>
            <ChevronLeft />
          </IconButton>
        </ChakraPagination.PrevTrigger>

        <ChakraPagination.Items
          render={(pageItem) => (
            <IconButton variant={{ base: "outline", _selected: "solid" }}>
              {pageItem.value}
            </IconButton>
          )}
        />

        <ChakraPagination.NextTrigger asChild>
          <IconButton
            disabled={pagination.page >= (pagination.totalPages ?? 1)}
          >
            <ChevronRight />
          </IconButton>
        </ChakraPagination.NextTrigger>
      </ButtonGroup>
    </ChakraPagination.Root>
  );
}
