import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /", () => {
  test("retorna 200 e mostra a página em construção", async () => {
    const resposta = await fetch(`${urlBase}/`);
    const html = await resposta.text();

    expect(resposta.status).toBe(200);
    expect(html).toContain("Em construção");
  });
});

describe("GET /pagina-que-nao-existe", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/pagina-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
