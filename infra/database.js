import { Client } from "pg";

function extrairHostDaUrl(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return undefined;
  }
}

function hostEhLocal(host) {
  return host === "localhost" || host === "127.0.0.1";
}

function obterSSL(host) {
  if (process.env.POSTGRES_CA) {
    return {
      ca: process.env.POSTGRES_CA,
    };
  }

  if (process.env.POSTGRES_SSL !== undefined) {
    return process.env.POSTGRES_SSL === "true";
  }

  if (hostEhLocal(host)) {
    return false;
  }

  return (
    Boolean(process.env.DATABASE_URL) || process.env.NODE_ENV === "production"
  );
}

export function configuracaoDoBanco() {
  if (process.env.DATABASE_URL) {
    const host = extrairHostDaUrl(process.env.DATABASE_URL);
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: obterSSL(host),
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
    ssl: obterSSL(process.env.POSTGRES_HOST),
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
