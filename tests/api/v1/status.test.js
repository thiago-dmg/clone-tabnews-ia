import { expect, test } from "vitest";

test("GET /api/v1/status retorna 200 com o status do banco", async () => {
  const response = await fetch("http://localhost:3000/api/v1/status");
  expect(response.status).toBe(200);

  const body = await response.json();

  expect(new Date(body.updated_at).toISOString()).toBe(body.updated_at);
  expect(body.dependencies.database.version).toMatch(/^19\.0/);
  expect(body.dependencies.database.max_connections).toBe(100);
  expect(body.dependencies.database.opened_connections).toBe(1);
});

test("GET /api/v1/status responde", async () => {
  await fetch("http://localhost:3000/api/v1/status");
});
