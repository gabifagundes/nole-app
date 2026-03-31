"use client";

import type { Category } from "@/utils/trpc";
import { Tag } from "@chakra-ui/react";
import { DynamicIcon, type IconName } from "lucide-react/dynamic";

interface CategoryBadgeProps {
  category: Category;
  onDelete?: (id: number) => void;
}

export const CategoryBadge = ({ category, onDelete }: CategoryBadgeProps) => {
  return (
    <Tag.Root variant="surface" colorPalette="bg" color="fg" width="fit-content">
      <Tag.StartElement color={`${category.color}.400`}>
        <DynamicIcon name={category.icon as IconName} size={14} />
      </Tag.StartElement>
      <Tag.Label>{category.name}</Tag.Label>
              {onDelete && (
          <Tag.EndElement>
            <Tag.CloseTrigger onClick={() => onDelete(category.id)} />
          </Tag.EndElement>
        )}
    </Tag.Root>
  );
};

export default CategoryBadge;
