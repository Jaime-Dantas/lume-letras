"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

type Palavra = {
  nome: string;
  imagem: string;
};

const palavras: Palavra[] = [
  { nome: "PATO", imagem: "/imagens/pato.png" },
  { nome: "BOLA", imagem: "/imagens/bola.png" },
  { nome: "CASA", imagem: "/imagens/casa.png" },
];

export default function Home() {
  const [indice, setIndice] = useState(0);
  const [resposta, setResposta] = useState("");
  const [resultado, setResultado] = useState<"" | "acertou" | "errou">("");

  const item = useMemo(() => palavras[indice], [indice]);

  function verificarResposta() {
    const texto = resposta.trim().toUpperCase();

    if (texto === item.nome) {
      setResultado("acertou");
      return;
    }

    setResultado("errou");
  }

  function proximaPalavra() {
    setIndice((prev) => (prev + 1) % palavras.length);
    setResposta("");
    setResultado("");
  }

  return (
    <main className="min-h-screen bg-sky-50 flex items-center justify-center p-6">
      <div className="w-full max-w-xl rounded-3xl bg-white shadow-lg p-8 text-center">
        <h1 className="text-3xl font-bold mb-2">Primeira Leitura</h1>
        <p className="text-gray-600 mb-6">
          Veja a imagem e digite a palavra.
        </p>

        <div className="flex justify-center mb-6">
          <Image
            src={item.imagem}
            alt={item.nome}
            width={220}
            height={220}
            className="rounded-2xl object-contain"
          />
        </div>

        <p className="text-4xl font-extrabold tracking-wider mb-6">
          {item.nome}
        </p>

        <input
          type="text"
          value={resposta}
          onChange={(e) => setResposta(e.target.value)}
          placeholder="Digite aqui"
          className="w-full rounded-2xl border border-gray-300 px-4 py-3 text-2xl text-center outline-none focus:border-sky-500"
        />

        <div className="mt-6 flex gap-3 justify-center">
          <button
            onClick={verificarResposta}
            className="rounded-2xl px-5 py-3 font-semibold bg-sky-600 text-white hover:bg-sky-700"
          >
            Verificar
          </button>

          <button
            onClick={proximaPalavra}
            className="rounded-2xl px-5 py-3 font-semibold bg-gray-200 hover:bg-gray-300"
          >
            Próxima
          </button>
        </div>

        {resultado === "acertou" && (
          <p className="mt-6 text-green-600 text-xl font-bold">Muito bem! Você acertou 🎉</p>
        )}

        {resultado === "errou" && (
          <p className="mt-6 text-red-600 text-xl font-bold">Quase! Tente de novo 💪</p>
        )}
      </div>
    </main>
  );
}