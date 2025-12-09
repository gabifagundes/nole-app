"use client";

import {
  ColorPicker,
  createListCollection,
  HStack,
  parseColor,
  Portal,
  Select,
  Stack,
  useSelect,
  type Color,
} from "@chakra-ui/react";
import React, { useMemo, useState } from "react";
import { set } from "zod";

const colors = createListCollection({
  items: [
    { label: "gray", value: "gray" },
    { label: "red", value: "red" },
    { label: "orange", value: "orange" },
    { label: "yellow", value: "yellow" },
    { label: "green", value: "green" },
    { label: "teal", value: "teal" },
    { label: "blue", value: "blue" },
    { label: "cyan", value: "cyan" },
    { label: "purple", value: "purple" },
    { label: "pink", value: "pink" },
  ],
  itemToValue: (color) => color.value,
});

export const ColorsDropdown = ({
  value,
  onChange,
}: {
  value?: string[];
  onChange: (value: string[]) => void;
}) => {
  return (
    <Select.Root
      value={value}
      collection={colors}
      onValueChange={({ value }) => onChange(value)}
    >
      <Select.HiddenSelect />
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText />
        </Select.Trigger>
        <Select.IndicatorGroup>
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Select.Positioner>
        <Select.Content>
          {colors.items.map((color) => (
            <Select.Item item={color} key={color.value}>
              {color.label}
              <Select.ItemIndicator />
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Positioner>
    </Select.Root>
  );
};
