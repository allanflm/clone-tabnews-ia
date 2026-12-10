import { query } from "@/infra/database";

export async function GET() {
  const atualizadoEm = new Date().toISOString();

  const versao = await query("SHOW server_version;");
  const maximoDeConexoes = await query("SHOW max_connections;");
  const conexoesAbertas = await query({
    text: "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = $1;",
    values: [process.env.POSTGRES_DB],
  });

  return Response.json({
    updated_at: atualizadoEm,
    dependencies: {
      database: {
        version: "18.0", // Quebra proposital para testar o CI.
        max_connections: Number(maximoDeConexoes.rows[0].max_connections),
        opened_connections: conexoesAbertas.rows[0].total,
      },
    },
  });
}
