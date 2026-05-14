export interface Tarefa {
  id: number;
  titulo: string;
}

const tarefas: Tarefa[] = [
  {
    id: 1,
    titulo: "Estudar Next.js",
  },
  {
    id: 2,
    titulo: "Aprender testes",
  },
];

export async function buscarTarefas() {
  return Promise.resolve(tarefas);
}