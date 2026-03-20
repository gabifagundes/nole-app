"use client";

import { authClient } from "@/lib/auth-client";
import { useForm } from "@tanstack/react-form";
import z from "zod";
import { useRouter } from "next/navigation";
import {
  Button,
  Card,
  Field,
  Input,
  Link,
  Stack,
  Text,
  Loader,
} from "@chakra-ui/react";
import { toaster } from "@/components/ui/toaster";
import NextLink from "next/link";
import { PasswordInput } from "./ui/password-input";

export default function LoginForm() {
  const router = useRouter();
  const { isPending } = authClient.useSession();

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    onSubmit: async ({ value }) => {
      await authClient.signIn.email(
        {
          email: value.email,
          password: value.password,
        },
        {
          onSuccess: () => {
            router.push("/expenses-config");
            toaster.success({
              title: "Sign in successful",
            });
          },
          onError: (error) => {
            toaster.error({
              title: "Error on signing in",
              description: error.error.message || error.error.statusText,
            });
          },
        },
      );
    },
    validators: {
      onSubmit: z.object({
        email: z.email("Invalid email address"),
        password: z.string().min(8, "Password must be at least 8 characters"),
      }),
    },
  });

  if (isPending) {
    return <Loader />;
  }

  return (
    <Card.Root maxW="md" mx="auto" mt="10" p="6">
      <Card.Header alignItems="center" justifyContent="center">
        <Card.Title>Welcome Back</Card.Title>
      </Card.Header>
      <Card.Body>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <Stack gap="6">
            <form.Field name="email">
              {(field) => (
                <Stack gap="4" align="flex-start" maxW="sm">
                  <Field.Root required>
                    <Field.Label htmlFor={field.name}>
                      Email <Field.RequiredIndicator />
                    </Field.Label>
                    <Input
                      id={field.name}
                      name={field.name}
                      type="email"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                    {field.state.meta.errors.map((error) => (
                      <Field.ErrorText key={error?.message}>
                        {error?.message}
                      </Field.ErrorText>
                    ))}
                  </Field.Root>
                </Stack>
              )}
            </form.Field>

            <form.Field name="password">
              {(field) => (
                <Stack gap="4" align="flex-start" maxW="sm">
                  <Field.Root required>
                    <Field.Label htmlFor={field.name}>
                      Password <Field.RequiredIndicator />
                    </Field.Label>
                    <PasswordInput
                      id={field.name}
                      name={field.name}
                      type="password"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                    {field.state.meta.errors.map((error) => (
                      <Field.ErrorText key={error?.message}>
                        {error?.message}
                      </Field.ErrorText>
                    ))}
                  </Field.Root>
                </Stack>
              )}
            </form.Field>

            <form.Subscribe>
              {(state) => (
                <Button
                  type="submit"
                  className="w-full"
                  loading={state.isSubmitting}
                  loadingText="Saving..."
                  disabled={!state.canSubmit || state.isSubmitting}
                >
                  {state.isSubmitting ? "Submitting..." : "Sign In"}
                </Button>
              )}
            </form.Subscribe>
          </Stack>
        </form>
      </Card.Body>

      <Card.Footer alignItems="center" justifyContent="center">
        <Text>
          Need an account?{" "}
          <Link asChild variant="underline">
            <NextLink href="/signup">Sign Up</NextLink>
          </Link>
        </Text>
      </Card.Footer>
    </Card.Root>
  );
}
