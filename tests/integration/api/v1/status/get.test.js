import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e o estado do banco de dados", async () => {
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    const corpo = await resposta.json();

    expect(resposta.status).toBe(200);

    const atualizadoEm = new Date(corpo.updated_at).toISOString();
    expect(corpo.updated_at).toBe(atualizadoEm);

    expect(corpo.dependencies.database).toEqual({
      version: "19.0",
      max_connections: 100,
      opened_connections: 1,
    });
  });
});

describe("GET /api/v1/status (sem expect)", () => {
  test("acessa a rota sem verificar nada", async () => {
    await fetch(`${urlBase}/api/v1/status`);
  });
});
