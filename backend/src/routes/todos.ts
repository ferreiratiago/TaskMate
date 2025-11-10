import type { Request, Response } from "express";
import { Router } from "express";

type Todo = {
  id: string;
  title: string;
  createdAt: string;
};

const todos: Todo[] = [
  {
    id: "seed-1",
    title: "Welcome to TaskMate!",
    createdAt: new Date().toISOString(),
  },
];

const router = Router();

router.get("/", (_req: Request, res: Response) => {
  res.json(todos);
});

export const todosRouter = router;
