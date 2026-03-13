import { IconButton, Stack } from "@chakra-ui/react";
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

export function CategoryIcon({
  name,
  size = 14,
}: {
  name?: string | null;
  size?: number;
}) {
  if (!name) return null;

  return <DynamicIcon name={name as IconName} size={size} />;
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
