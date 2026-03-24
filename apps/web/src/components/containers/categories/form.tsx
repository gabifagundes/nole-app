"use client";
import { ColorsDropdown } from "@/components/ui/colors-dropdown";
import IconsSelector from "@/components/ui/icons-selector";
import { TransactionType, trpc } from "@/utils/trpc";
import { Stack, Field, Input, Button } from "@chakra-ui/react";
import { useForm } from "@tanstack/react-form";
import { useQueryClient } from "@tanstack/react-query";
import z from "zod";

export default function CategoriesForm({
  id,
  onSuccess,
}: {
  id?: number;
  onSuccess?: () => void;
}) {
  const queryClient = useQueryClient();

  const { data: category } = trpc.categories.getById.useQuery(
    { id: Number(id) },
    { enabled: !!id },
  );

  const updateMutation = trpc.categories.update.useMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [["categories", "getAll"]],
      });
      onSuccess?.();
    },
  });

  const createMutation = trpc.categories.create.useMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [["categories", "getAll"]],
      });
      onSuccess?.();
    },
  });

  const form = useForm({
    defaultValues: {
      name: category?.name ?? "",
      icon: category?.icon ?? null,
      color: category?.color ?? "blue",
      type: category?.type ?? "EXPENSE",
    },
    onSubmit: (values) => {
      if (id) return updateMutation.mutate({ id, ...values.value });

      return createMutation.mutate(values.value);
    },
    validators: {
      onSubmit: z.object({
        name: z.string().min(2, "Name must be at least 2 characters"),
        icon: z.string().nullable(),
        color: z.string(),
        type: z.enum(TransactionType),
      }),
    },
  });

  return (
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

                  {!!errors.length &&
                    errors.map((error) => (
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
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  {!!errors.length &&
                    errors.map((error) => (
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
                  <Field.Label htmlFor={field.name}>Color</Field.Label>
                  <ColorsDropdown
                    value={[field.state.value]}
                    onChange={(value) => {
                      field.handleChange(String(value[0]));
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
                <form.Subscribe>
                  {(state) => (
                    <IconsSelector
                      value={field.state.value}
                      onClick={(value) => field.handleChange(value)}
                      currentColor={state.values.color}
                    />
                  )}
                </form.Subscribe>
              </Stack>
            );
          }}
        </form.Field>
        <form.Subscribe>
          {() => (
            <Button
              variant="solid"
              type="submit"
              className="w-full"
              loadingText="Saving..."
              loading={updateMutation.isPending || createMutation.isPending}
            >
              Save
            </Button>
          )}
        </form.Subscribe>
      </Stack>
    </form>
  );
}
