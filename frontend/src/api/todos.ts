import type { Todo } from "../types/todo";

const API_BASE_URL = (
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ??
  "http://localhost:4000"
).replace(/\/+$/, "");

const withApiBase = (path: string) => `${API_BASE_URL}${path}`;

export const fetchTodos = async (): Promise<Todo[]> => {
  const response = await fetch(withApiBase("/api/todos"));

  if (!response.ok) {
    throw new Error("Unable to load todos.");
  }

  return (await response.json()) as Todo[];
};
