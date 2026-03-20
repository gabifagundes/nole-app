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
  Stack,
  Text,
  Loader,
  Link,
} from "@chakra-ui/react";
import { toaster } from "@/components/ui/toaster";
import NextLink from "next/link";

export default function SignUpPage() {
  const router = useRouter();
  const { isPending } = authClient.useSession();

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      name: "",
    },
    onSubmit: async ({ value }) => {
      await authClient.signUp.email(
        {
          email: value.email,
          password: value.password,
          name: value.name,
        },
        {
          onSuccess: () => {
            router.push("/");
            toaster.success({
              title: "Sign up successful",
            });
          },
          onError: (error) => {
            toaster.error({
              title: "Error on signing up",
              description: error.error.message || error.error.statusText,
            });
          },
        },
      );
    },
    validators: {
      onSubmit: z.object({
        name: z.string().min(2, "Name must be at least 2 characters"),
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
        <Card.Title>Create Account</Card.Title>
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
            <form.Field name="name">
              {(field) => (
                <Stack gap="4" align="flex-start" maxW="sm">
                  <Field.Root required>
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
                    {field.state.meta.errors.map((error) => (
                      <Field.ErrorText key={error?.message}>
                        {error?.message}
                      </Field.ErrorText>
                    ))}
                  </Field.Root>
                </Stack>
              )}
            </form.Field>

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
                    <Input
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
                  variant="solid"
                  type="submit"
                  className="w-full"
                  loading={state.isSubmitting}
                  loadingText="Saving..."
                  disabled={!state.canSubmit || state.isSubmitting}
                >
                  {state.isSubmitting ? "Submitting..." : "Sign Up"}
                </Button>
              )}
            </form.Subscribe>
          </Stack>
        </form>
      </Card.Body>

      <Card.Footer alignItems="center" justifyContent="center">
        <Text>
          Already have an account?{" "}
          <Link asChild variant="underline">
            <NextLink href="/">Sign In</NextLink>
          </Link>
        </Text>
      </Card.Footer>
    </Card.Root>
  );
}
