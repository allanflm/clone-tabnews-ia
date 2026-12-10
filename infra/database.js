import { Client } from "pg";

export function configuracaoDoBanco() {
  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
  };
}

export async function query(consulta) {
  const cliente = new Client(configuracaoDoBanco());
  await cliente.connect();
  try {
    return await cliente.query(consulta);
  } finally {
    await cliente.end();
  }
}
