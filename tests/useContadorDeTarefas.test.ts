import { renderHook } from "@testing-library/react";

import { useContadorDeTarefas } from "@/hooks/useContadorDeTarefas";

describe(
  "useContadorDeTarefas",
  () => {
    it(
      "retorna quantidade correta",
      () => {
        const tarefas = [
          {
            id: 1,
            titulo: "Tarefa 1",
          },
          {
            id: 2,
            titulo: "Tarefa 2",
          },
        ];

        const { result } =
          renderHook(() =>
            useContadorDeTarefas(
              tarefas
            )
          );

        expect(
          result.current
        ).toBe(2);
      }
    );

    it(
      "retorna zero sem tarefas",
      () => {
        const { result } =
          renderHook(() =>
            useContadorDeTarefas(
              []
            )
          );

        expect(
          result.current
        ).toBe(0);
      }
    );
  }
);