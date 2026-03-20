import { Icon, IconButton, Stack, type ColorPalette } from "@chakra-ui/react";
import { DynamicIcon, type IconName } from "lucide-react/dynamic";

export const categoryIconNames: IconName[] = [
  "shirt",
  "store",
  "house-heart",
  "shopping-cart",
  "shopping-bag",
  "utensils-crossed",
  "car",
  "bus",
  "plane",
  "heart-pulse",
  "pill",
  "briefcase",
  "graduation-cap",
  "home",
  "receipt",
  "wallet",
  "piggy-bank",
  "paw-print",
  "gamepad-2",
  "dumbbell",
  "coffee",
  "book-open",
  "landmark",
  "smartphone",
];

export function IconApp({
  name,
  size = 14,
  color,
}: {
  name?: string | null;
  size?: number;
  color?: string | null;
}) {
  if (!name) return null;

  return (
    <Icon color={color as ColorPalette} asChild>
      <DynamicIcon name={name as IconName} size={size} />
    </Icon>
  );
}

const IconsSelector = ({
  value,
  onClick,
  currentColor,
}: {
  value: string | null;
  onClick: (value: string) => void;
  currentColor?: string;
}) => {
  return (
    <>
      <Stack direction="row" flexWrap="wrap">
        {categoryIconNames.map((iconName) => (
          <IconButton
            onClick={() => onClick(iconName)}
            size="xs"
            colorPalette={currentColor ?? "cyan"}
            key={iconName}
            variant={iconName === value ? "solid" : "ghost"}
          >
            <DynamicIcon name={iconName} size={14} />
          </IconButton>
        ))}
      </Stack>
    </>
  );
};

export default IconsSelector;
