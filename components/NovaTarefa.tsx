"use client";

import { useState } from "react";

interface Props {
  adicionarTarefa: (titulo: string) => void;
}

export default function NovaTarefa({
  adicionarTarefa,
}: Props) {
  const [titulo, setTitulo] = useState("");

  function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    if (!titulo.trim()) return;

    adicionarTarefa(titulo);

    setTitulo("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Digite uma tarefa"
        value={titulo}
        onChange={(e) =>
          setTitulo(e.target.value)
        }
      />

      <button type="submit">
        Adicionar
      </button>
    </form>
  );
}