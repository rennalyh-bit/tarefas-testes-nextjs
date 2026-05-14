import { useMemo } from "react";

export function useContadorDeTarefas(
  tarefas: {
    id: number;
    titulo: string;
  }[]
) {
  const total = useMemo(() => {
    return tarefas.length;
  }, [tarefas]);

  return total;
}