"use client";

import { useState } from "react";

import NovaTarefa from "@/components/NovaTarefa";

import { tarefas as tarefasIniciais } from "@/data/tarefas";

import { useContadorDeTarefas } from "@/hooks/useContadorDeTarefas";

export default function ListaTarefas() {
  const [tarefas, setTarefas] =
    useState(tarefasIniciais);

  const total =
    useContadorDeTarefas(
      tarefas.length
    );

  function adicionarTarefa(
    titulo: string
  ) {
    const nova = {
      id: Date.now(),
      titulo,
    };

    setTarefas([...tarefas, nova]);
  }

  function removerTarefa(id: number) {
    setTarefas(
      tarefas.filter(
        (tarefa) => tarefa.id !== id
      )
    );
  }

  return (
    <div>
      <p>Total: {total}</p>

      <NovaTarefa
        adicionarTarefa={
          adicionarTarefa
        }
      />

      <ul>
        {tarefas.map((tarefa) => (
          <li key={tarefa.id}>
            {tarefa.titulo}

            <button
              onClick={() =>
                removerTarefa(
                  tarefa.id
                )
              }
            >
              Remover
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}