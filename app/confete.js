"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Decorativo: carregado só no navegador, fora do bundle inicial.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);

  useEffect(() => {
    function atualizar() {
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    }
    atualizar();
    window.addEventListener("resize", atualizar);
    return () => window.removeEventListener("resize", atualizar);
  }, []);

  if (!tamanho) return null;

  return (
    <Confetti
      width={tamanho.width}
      height={tamanho.height}
      recycle={false}
      numberOfPieces={400}
    />
  );
}
