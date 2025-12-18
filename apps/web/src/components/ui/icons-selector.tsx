import { type ReactNode } from "react";
import { IconButton, Stack } from "@chakra-ui/react";
import { HouseHeart, Shirt, Store } from "lucide-react";

export const iconList: Record<string, ReactNode> = {
  LuShirt: <Shirt size={14} />,
  LuStore: <Store size={14} />,
  LuHouse: <HouseHeart size={14} />,
};

const IconsSelector = ({
  value,
  onClick,
}: {
  value: string | null;
  onClick: (value: string) => void;
}) => {
  const keys = Object.keys(iconList);
  return (
    <>
      <Stack direction="row">
        {keys.map((key) => (
          <IconButton
            onClick={() => onClick(key)}
            size="xs"
            colorPalette={value === key ? "cyan" : "current"}
            key={key}
          >
            {iconList[key]}
          </IconButton>
        ))}
      </Stack>
    </>
  );
};

export default IconsSelector;
