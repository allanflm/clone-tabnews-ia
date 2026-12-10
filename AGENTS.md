# AGENTS.md

## Sobre o projeto

**clone-tabnews-ia** é uma implementação do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), desenvolvida com o auxílio de agentes de IA.

## Stack

- **Next.js** com App Router (pasta `app/`)
- **React**

As versões exatas estão no `package.json`.

## Comandos

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção
- `npm run start` — sobe o build de produção
- `npm run services:up` — sobe o Postgres local no Docker (`infra/compose.yaml`)
- `npm run services:stop` / `npm run services:down` — para / remove o Postgres local
- `npm test` — faz o build e roda os testes (o banco precisa estar no ar)

## Convenções

- Idioma do projeto, da interface e dos commits: português (pt-BR).

## Testes

- **Toda rota precisa de um teste E2E** que acessa o servidor e o banco de verdade, sem mocks. O teste faz uma requisição HTTP ao servidor que o `tests/servidor.js` sobe, e o servidor consulta o Postgres local.
- Os testes ficam em `tests/integration/`, espelhando o caminho da rota (ex.: `GET /api/v1/status` → `tests/integration/api/v1/status/get.test.js`).
- As credenciais do banco ficam no `.env.development`.
