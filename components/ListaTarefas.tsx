"use client";

import { useState } from "react";

import NovaTarefa from "@/components/NovaTarefa";

import {
  Tarefa,
} from "@/data/tarefas";

import { useContadorDeTarefas } from "@/hooks/useContadorDeTarefas";

interface Props {
  tarefasIniciais: Tarefa[];
}

export default function ListaTarefas({
  tarefasIniciais,
}: Props) {
  const [tarefas, setTarefas] =
    useState(tarefasIniciais);

  const total =
    useContadorDeTarefas(
      tarefas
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
      <p>Total de tarefas: {total}</p>

      <NovaTarefa
        adicionarTarefa={
          adicionarTarefa
        }
      />

      <ul>
        {tarefas.map((tarefa) => (
          <li
            key={tarefa.id}
            style={{
              marginBottom: "10px",
            }}
          >
            {tarefa.titulo}

            <button
              onClick={() =>
                removerTarefa(
                  tarefa.id
                )
              }
              style={{
                marginLeft: "10px",
              }}
            >
              Remover
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}