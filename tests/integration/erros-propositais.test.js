import { describe, expect, test, vi } from "vitest";

describe("erros propositais para validar o CI", () => {
  test("tem uma variável não usada", () => {
    const naoUsada = 1;

    expect(1 + 1).toBe(2);
  });

  test("usa um mock", () => {
    const dobro = vi.fn((numero) => numero * 2);

    expect(dobro(2)).toBe(4);
  });

  test("tem um expect que nunca é executado", () => {
    for (const item of []) {
      expect(item).toBe("nunca chega aqui");
    }
  });
});
