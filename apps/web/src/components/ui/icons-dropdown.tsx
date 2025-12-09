import {
  Combobox,
  Portal,
  Stack,
  useFilter,
  useListCollection,
} from "@chakra-ui/react";
import { iconList, Icons } from "./icons";

export const IconsDropdown = ({
  value,
  onChange,
}: {
  value: string[];
  onChange: (value: string[]) => void;
}) => {
  const { contains } = useFilter({ sensitivity: "base" });

  const icons = Object.keys(iconList).map((key) => ({
    label: key,
    value: key,
  }));

  const { collection, filter } = useListCollection({
    initialItems: icons,
    filter: contains,
  });

  return (
    <Combobox.Root
      value={value}
      positioning={{ strategy: "fixed", hideWhenDetached: true }}
      collection={collection}
      onInputValueChange={(e) => filter(e.inputValue)}
      onValueChange={(details) => onChange(details.value)}
      openOnClick
    >
      <Combobox.Label>Icons:</Combobox.Label>
      <Combobox.Control>
        <Combobox.Input placeholder="Type to search" />
        <Combobox.IndicatorGroup>
          <Combobox.ClearTrigger />
          <Combobox.Trigger />
        </Combobox.IndicatorGroup>
      </Combobox.Control>
      <Combobox.Positioner>
        <Combobox.Content>
          <Combobox.Empty>No items found</Combobox.Empty>
          {collection.items.map((item) => (
            <Combobox.Item item={item} key={item.value}>
              <Stack direction="row" align="center">
                <Icons name={item.value} />
                {item.label}
              </Stack>
              <Combobox.ItemIndicator />
            </Combobox.Item>
          ))}
        </Combobox.Content>
      </Combobox.Positioner>
    </Combobox.Root>
  );
};
