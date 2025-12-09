"use client";

import { ColorsDropdown } from "@/components/ui/colors-dropdown";
import { IconsDropdown } from "@/components/ui/icons-dropdown";
import IconsSelector from "@/components/ui/icons-selector";
import TransactionTypeField from "@/components/ui/transaction-type";
import { trpc } from "@/utils/trpc";
import {
  Popover,
  Portal,
  Stack,
  Field,
  Input,
  Button,
  NumberInput,
} from "@chakra-ui/react";
import type {
  Categories,
  CreateCategories,
} from "@nole-app/api/routers/category";
import { useForm } from "@tanstack/react-form";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { type ReactNode, use, useState } from "react";
import z from "zod";

export default function CategoriesForm({
  trigger,
  category,
}: {
  trigger: ReactNode;
  category?: Categories;
}) {
  const [open, setOpen] = useState(false);

  const queryClient = useQueryClient();

  const updateMutation = useMutation(
    trpc.categories.update.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [["categories", "getAll"]],
        });
        form.reset();
        setOpen(false);
      },
    })
  );

  const createMutation = useMutation(
    trpc.categories.create.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [["categories", "getAll"]],
        });
        form.reset();
        setOpen(false);
      },
    })
  );

  console.log("category", category);
  const form = useForm({
    defaultValues: {
      name: category?.name ?? "",
      icon: category?.icon ?? "",
      color: category?.color ?? "blue",
      type: category?.type ?? "EXPENSE",
      budget: category?.budget ?? 0,
    },
    onSubmit: async ({ value }: { value: CreateCategories }) => {
      if (category) {
        updateMutation.mutate({
          ...value,
          id: category.id,
        });
        return;
      }
      createMutation.mutate(value);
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
                            <TransactionTypeField
                              value={field.state.value}
                              onChange={(value) => {
                                field.handleChange(value);
                              }}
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
                              formatOptions={{
                                style: "currency",
                                currency: "BRL",
                                currencyDisplay: "code",
                                currencySign: "standard",
                              }}
                              onValueChange={({ value }) =>
                                field.handleChange(Number(value))
                              }
                            >
                              <NumberInput.Control />
                              <NumberInput.Input />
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
                        loading={createMutation.isPending}
                        loadingText="Saving..."
                        disabled={createMutation.isPending}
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
