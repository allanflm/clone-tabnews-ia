import { spawn } from "node:child_process";

const PORTA = 3100;
export const URL_BASE = `http://localhost:${PORTA}`;

let servidor;

async function aguardarServidor(tentativas = 60) {
  for (let i = 0; i < tentativas; i++) {
    if (servidor.exitCode !== null) {
      throw new Error(`O servidor encerrou com código ${servidor.exitCode}.`);
    }
    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
  throw new Error(`O servidor não respondeu em ${URL_BASE}.`);
}

export async function setup({ provide }) {
  servidor = spawn("npx", ["next", "start", "-p", String(PORTA)], {
    stdio: "ignore",
    detached: true,
  });
  await aguardarServidor();
  provide("urlBase", URL_BASE);
}

export async function teardown() {
  if (!servidor || servidor.exitCode !== null) return;
  const encerrado = new Promise((resolve) => servidor.once("exit", resolve));
  // Encerra o grupo de processos inteiro (npx e o next por baixo dele).
  process.kill(-servidor.pid, "SIGTERM");
  await encerrado;
}
