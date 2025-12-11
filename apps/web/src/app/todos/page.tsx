"use client";

import { useState } from "react";

import { useMutation, useQuery } from "@tanstack/react-query";
import { trpc } from "@/utils/trpc";
import {
  Button,
  Card,
  CardBody,
  CheckboxCard,
  Input,
  Spinner,
  Stack,
  VStack,
} from "@chakra-ui/react";
import { Trash2 } from "lucide-react";

export default function TodosPage() {
  const [newTodoText, setNewTodoText] = useState("");

  const {
    data = [],
    isLoading,
    refetch,
  } = useQuery(trpc.todo.getAll.queryOptions());
  const createMutation = useMutation(
    trpc.todo.create.mutationOptions({
      onSuccess: () => {
        refetch();
        setNewTodoText("");
      },
    })
  );
  const toggleMutation = useMutation(
    trpc.todo.toggle.mutationOptions({
      onSuccess: () => {
        refetch();
      },
    })
  );
  const deleteMutation = useMutation(
    trpc.todo.delete.mutationOptions({
      onSuccess: () => {
        refetch();
      },
    })
  );

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodoText.trim()) {
      createMutation.mutate({ text: newTodoText });
    }
  };

  const handleToggleTodo = (id: number, completed: boolean) => {
    toggleMutation.mutate({ id, completed: !completed });
  };

  const handleDeleteTodo = (id: number) => {
    deleteMutation.mutate({ id });
  };

  return (
    <Card.Root maxW="md" mx="auto" mt="10" p="6">
      <Card.Header>
        <Card.Title>Todo List</Card.Title>
        <Card.Description>Manage your tasks efficiently</Card.Description>
      </Card.Header>
      <Card.Body display="flex" flexDirection="column" gap="4">
        <form
          onSubmit={handleAddTodo}
          className="mb-6 flex items-center space-x-2"
        >
          <Stack direction="row" spaceX={2} flex="1">
            <Input
              value={newTodoText}
              onChange={(e) => setNewTodoText(e.target.value)}
              placeholder="Add a new task..."
              disabled={createMutation.isPending}
            />
            <Button
              type="submit"
              disabled={createMutation.isPending || !newTodoText.trim()}
            >
              {createMutation.isPending ? <Spinner /> : "Add"}
            </Button>
          </Stack>
        </form>

        {isLoading ? (
          <div className="flex justify-center py-4">
            <Spinner />
          </div>
        ) : data.length === 0 ? (
          <p className="py-4 text-center">No todos yet. Add one above!</p>
        ) : (
          <VStack spaceY={2} align="stretch">
            {data.map((todo) => (
              <CheckboxCard.Root
                key={todo.id}
                checked={todo.completed}
                onCheckedChange={() =>
                  handleToggleTodo(todo.id, todo.completed)
                }
              >
                <CheckboxCard.HiddenInput />
                <CheckboxCard.Control
                  display="flex"
                  alignItems="center"
                  justifyContent="space-between"
                  width="100%"
                >
                  {toggleMutation.variables?.id === todo.id &&
                  toggleMutation.isPending ? (
                    <Spinner />
                  ) : (
                    <CheckboxCard.Indicator />
                  )}
                  <CheckboxCard.Content>
                    <CheckboxCard.Label>{todo.text}</CheckboxCard.Label>
                  </CheckboxCard.Content>
                  <Button
                    loading={
                      deleteMutation.variables?.id === todo.id &&
                      deleteMutation.isPending
                    }
                    variant="ghost"
                    onClick={() => handleDeleteTodo(todo.id)}
                    aria-label="Delete todo"
                  >
                    <Trash2 />
                  </Button>
                </CheckboxCard.Control>
              </CheckboxCard.Root>
            ))}
          </VStack>
        )}
      </Card.Body>
    </Card.Root>
  );
}
