"use client";

import { ColorsDropdown } from "@/components/ui/colors-dropdown";
import IconsSelector from "@/components/ui/icons-selector";
import {
  Popover,
  Portal,
  Stack,
  Field,
  Input,
  Button,
  NumberInput,
  InputGroup,
} from "@chakra-ui/react";
import type {
  Category,
  CreateCategories,
} from "@nole-app/api/routers/category";
import { useForm } from "@tanstack/react-form";
import { DollarSign } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import z from "zod";

export default function CategoriesForm({
  trigger,
  category,
  onSubmit,
  isLoading,
}: {
  trigger: ReactNode;
  onSubmit: (category: CreateCategories) => void;
  isLoading: boolean;
  category?: Category;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      setOpen(false);
      form.reset();
    }
  }, [isLoading]);

  const form = useForm({
    defaultValues: {
      name: category?.name ?? "",
      icon: category?.icon ?? "",
      color: category?.color ?? "blue",
      type: category?.type ?? "EXPENSE",
      budget: category?.budget ?? 0,
    },
    onSubmit: (values) => {
      onSubmit(values.value);
    },
    validators: {
      onSubmit: z.object({
        name: z.string().min(2, "Name must be at least 2 characters"),
        icon: z.string(),
        color: z.string(),
        type: z.enum(["INCOME", "EXPENSE"]),
        budget: z.number(),
      }),
    },
  });

  return (
    <Popover.Root open={open} onOpenChange={(e) => setOpen(e.open)}>
      <Popover.Trigger asChild>{trigger}</Popover.Trigger>
      <Portal>
        <Popover.Positioner>
          <Popover.Content>
            <Popover.Arrow />
            <Popover.Body>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  form.handleSubmit();
                }}
              >
                <Stack gap="6">
                  <form.Field name="type">
                    {(field) => {
                      const errors = field.state.meta.errors;
                      return (
                        <Stack gap="4" align="flex-start" maxW="sm">
                          <Field.Root required invalid={!!errors.length}>
                            <Field.Label htmlFor={field.name}>
                              Type <Field.RequiredIndicator />
                            </Field.Label>
                            {/* <TransactionTypeField
                              value={field.state.value}
                              onChange={(value) => {
                                field.handleChange(value);
                              }}
                            /> */}

                            {!!errors.length &&
                              errors.map((error, index) => (
                                <Field.ErrorText key={error?.message}>
                                  {error?.message}
                                </Field.ErrorText>
                              ))}
                          </Field.Root>
                        </Stack>
                      );
                    }}
                  </form.Field>

                  <form.Field name="name">
                    {(field) => {
                      const errors = field.state.meta.errors;
                      return (
                        <Stack gap="4" align="flex-start" maxW="sm">
                          <Field.Root required invalid={!!errors.length}>
                            <Field.Label htmlFor={field.name}>
                              Name <Field.RequiredIndicator />
                            </Field.Label>
                            <Input
                              id={field.name}
                              name={field.name}
                              value={field.state.value}
                              onBlur={field.handleBlur}
                              onChange={(e) =>
                                field.handleChange(e.target.value)
                              }
                            />
                            {!!errors.length &&
                              errors.map((error, index) => (
                                <Field.ErrorText key={error?.message}>
                                  {error?.message}
                                </Field.ErrorText>
                              ))}
                          </Field.Root>
                        </Stack>
                      );
                    }}
                  </form.Field>
                  <form.Field name="budget">
                    {(field) => {
                      const errors = field.state.meta.errors;
                      return (
                        <Stack gap="4" align="flex-start" maxW="sm">
                          <Field.Root required invalid={!!errors.length}>
                            <Field.Label htmlFor={field.name}>
                              Budget
                            </Field.Label>
                            <NumberInput.Root
                              id={field.name}
                              name={field.name}
                              value={String(field.state.value)}
                              onValueChange={({ value }) =>
                                field.handleChange(Number(value))
                              }
                            >
                              <NumberInput.Control />
                              <InputGroup startElement={<DollarSign />}>
                                <NumberInput.Input />
                              </InputGroup>
                            </NumberInput.Root>

                            {!!errors.length &&
                              errors.map((error, index) => (
                                <Field.ErrorText key={error?.message}>
                                  {error?.message}
                                </Field.ErrorText>
                              ))}
                          </Field.Root>
                        </Stack>
                      );
                    }}
                  </form.Field>

                  <form.Field name="color">
                    {(field) => {
                      const errors = field.state.meta.errors;

                      return (
                        <Stack gap="4" align="flex-start" maxW="sm">
                          <Field.Root required invalid={!!errors.length}>
                            <Field.Label htmlFor={field.name}>
                              Color
                            </Field.Label>
                            <ColorsDropdown
                              value={[field.state.value]}
                              onChange={(value) => {
                                field.handleChange(value[0]);
                              }}
                            />
                          </Field.Root>
                        </Stack>
                      );
                    }}
                  </form.Field>
                  <form.Field name="icon">
                    {(field) => {
                      return (
                        <Stack gap="4" align="flex-start" maxW="sm">
                          <IconsSelector
                            value={field.state.value}
                            onClick={(value) => field.handleChange(value)}
                          />
                          {/* <IconsDropdown
                              value={[field.state.value]}
                              onChange={(value) => {
                                field.handleChange(value[0]);
                              }}
                            /> */}
                        </Stack>
                      );
                    }}
                  </form.Field>
                  <form.Subscribe>
                    {(state) => (
                      <Button
                        variant="solid"
                        type="submit"
                        className="w-full"
                        loading={isLoading}
                        loadingText="Saving..."
                        disabled={isLoading}
                      >
                        Save
                      </Button>
                    )}
                  </form.Subscribe>
                </Stack>
              </form>
            </Popover.Body>
            <Popover.CloseTrigger />
          </Popover.Content>
        </Popover.Positioner>
      </Portal>
    </Popover.Root>
  );
}
