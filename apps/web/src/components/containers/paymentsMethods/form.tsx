"use client";

import { trpc } from "@/utils/trpc";
import { Popover, Portal, Stack, Field, Input, Button } from "@chakra-ui/react";
import type { PaymentMethods } from "@nole-app/api/routers/paymentMethods";
import { useForm } from "@tanstack/react-form";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { type ReactNode, use, useState } from "react";
import z from "zod";

export default function PaymentMethodForm({
  trigger,
  method,
}: {
  trigger: ReactNode;
  method?: PaymentMethods;
}) {
  const [open, setOpen] = useState(false);

  const queryClient = useQueryClient();

  const updateMutation = useMutation(
    trpc.paymentMethods.update.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [["paymentMethods", "getAll"]],
        });
        form.reset();
        setOpen(false);
      },
    })
  );

  const createMutation = useMutation(
    trpc.paymentMethods.create.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [["paymentMethods", "getAll"]],
        });
        form.reset();
        setOpen(false);
      },
    })
  );

  const form = useForm({
    defaultValues: {
      name: method?.name ?? "",
    },
    onSubmit: async ({ value }) => {
      if (method) {
        updateMutation.mutate({ id: method.id, name: value.name });
        return;
      }
      createMutation.mutate({ name: value.name });
    },
    validators: {
      onSubmit: z.object({
        name: z.string().min(2, "Name must be at least 2 characters"),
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
