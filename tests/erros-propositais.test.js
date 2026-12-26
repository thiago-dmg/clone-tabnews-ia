import { expect, test, vi } from "vitest";

test("usa um mock", () => {
  const mock = vi.fn();
  mock();
  expect(mock).toHaveBeenCalled();
});

test("tem um expect que nunca é executado", () => {
  [].forEach((item) => {
    expect(item).toBe(1);
  });
});
