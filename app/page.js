import { Suspense } from "react";
import { connection } from "next/server";
import Confete from "./confete";

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new",
      { cache: "no-store", signal: AbortSignal.timeout(3000) },
    );
    if (!resposta.ok) return null;
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function TotalDeConteudos() {
  await connection();
  const total = await buscarTotalDeConteudos();

  return (
    <p className="total">
      {total === null
        ? "Não foi possível carregar o total de conteúdos publicados no TabNews."
        : `${total.toLocaleString("pt-BR")} conteúdos publicados no TabNews`}
    </p>
  );
}

export default function Home() {
  return (
    <main>
      <Confete />
      <h1>Em construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      <Suspense
        fallback={<p className="total">Carregando total de conteúdos…</p>}
      >
        <TotalDeConteudos />
      </Suspense>
      <a href="/">Página inicial</a>
      <a href="https://www.tabnews.com.br">Acesse o TabNews oficial</a>
    </main>
  );
}
