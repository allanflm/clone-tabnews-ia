import { afterEach, describe, expect, test } from "vitest";
import { configuracaoDoBanco, query } from "../../../infra/database.js";

const ambienteOriginal = { ...process.env };

afterEach(() => {
  for (const chave of Object.keys(process.env)) {
    if (!(chave in ambienteOriginal)) {
      delete process.env[chave];
    }
  }
  Object.assign(process.env, ambienteOriginal);
});

describe("configuração do banco de dados", () => {
  test("prefere DATABASE_URL em vez das credenciais separadas e ativa SSL para hosts remotos", () => {
    process.env.DATABASE_URL =
      "postgresql://usuario:senha@ep-exemplo.us-east-2.aws.neon.tech/neondb";
    process.env.POSTGRES_HOST = "host-ignorado";

    const config = configuracaoDoBanco();

    expect(config).toEqual({
      connectionString:
        "postgresql://usuario:senha@ep-exemplo.us-east-2.aws.neon.tech/neondb",
      ssl: true,
    });
  });

  test("conecta ao banco real usando DATABASE_URL mesmo com credenciais separadas inválidas", async () => {
    const {
      POSTGRES_USER,
      POSTGRES_PASSWORD,
      POSTGRES_HOST,
      POSTGRES_PORT,
      POSTGRES_DB,
    } = process.env;

    process.env.DATABASE_URL = `postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@${POSTGRES_HOST}:${POSTGRES_PORT}/${POSTGRES_DB}`;
    process.env.POSTGRES_HOST = "host-invalido";
    process.env.POSTGRES_PASSWORD = "senha-invalida";

    const resultado = await query("SELECT 1 + 1 AS soma;");

    expect(resultado.rows[0].soma).toBe(2);
  });
});
