"use client";

import { Flex, RadioCard } from "@chakra-ui/react";

const colors = [
  "gray",
  "red",
  "orange",
  "yellow",
  "green",
  "teal",
  "blue",
  "cyan",
  "purple",
  "pink",
];

export const ColorsSelector = ({
  value = "blue",
  onChange,
}: {
  value?: string;
  onChange: (value: string) => void;
}) => {
  return (
    <Flex wrap="wrap" gap={2}>
      {colors.map((color) => (
        <RadioCard.Root
          key={color}
          size="md"
          value={color}
          colorPalette={color}
          onClick={() => onChange(color)}
          variant={value === color ? "solid" : "subtle"}
        >
          <RadioCard.Item value={color}>
            <RadioCard.ItemHiddenInput />
            <RadioCard.ItemControl colorPalette={color} />
          </RadioCard.Item>
        </RadioCard.Root>
      ))}
    </Flex>
  );
};
