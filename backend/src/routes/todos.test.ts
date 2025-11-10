import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../index";

describe("GET /api/todos", () => {
  it("returns the seeded todo list", async () => {
    const app = createApp();

    const response = await request(app).get("/api/todos");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThanOrEqual(1);
    expect(response.body[0]).toMatchObject({
      id: "seed-1",
      title: "Welcome to TaskMate!",
    });
  });
});
