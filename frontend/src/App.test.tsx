import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import type { Todo } from "./types/todo";

const { fetchTodosMock } = vi.hoisted(() => ({
  fetchTodosMock: vi.fn<() => Promise<Todo[]>>(),
}));

vi.mock("./api/todos", () => ({
  fetchTodos: fetchTodosMock,
}));

const mockTodos: Todo[] = [
  {
    id: "seed-1",
    title: "Welcome to TaskMate!",
    createdAt: "2024-01-01T00:00:00.000Z",
  },
  {
    id: "seed-2",
    title: "Review pairing exercise",
    createdAt: "2024-01-02T12:30:00.000Z",
  },
];

afterEach(() => {
  fetchTodosMock.mockReset();
});

describe("App", () => {
  it("renders todos returned by the API client", async () => {
    fetchTodosMock.mockResolvedValueOnce(mockTodos);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("Welcome to TaskMate!")).toBeInTheDocument();
      expect(screen.getByText("Review pairing exercise")).toBeInTheDocument();
    });

    expect(fetchTodosMock).toHaveBeenCalledTimes(1);
  });
});
