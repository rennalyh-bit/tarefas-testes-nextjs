import {
  render,
  screen,
  fireEvent,
} from "@testing-library/react";

import NovaTarefa from "@/components/NovaTarefa";

describe("NovaTarefa", () => {
  it(
    "renderiza input e botão",
    () => {
      render(
        <NovaTarefa
          adicionarTarefa={() => {}}
        />
      );

      expect(
        screen.getByPlaceholderText(
          "Digite uma tarefa"
        )
      ).toBeInTheDocument();

      expect(
        screen.getByText(
          "Adicionar"
        )
      ).toBeInTheDocument();
    }
  );

  it(
    "adiciona tarefa",
    () => {
      const mockAdicionar =
        jest.fn();

      render(
        <NovaTarefa
          adicionarTarefa={
            mockAdicionar
          }
        />
      );

      const input =
        screen.getByPlaceholderText(
          "Digite uma tarefa"
        );

      fireEvent.change(input, {
        target: {
          value: "Nova tarefa",
        },
      });

      fireEvent.click(
        screen.getByText(
          "Adicionar"
        )
      );

      expect(
        mockAdicionar
      ).toHaveBeenCalledWith(
        "Nova tarefa"
      );
    }
  );

  it(
    "não adiciona tarefa vazia",
    () => {
      const mockAdicionar =
        jest.fn();

      render(
        <NovaTarefa
          adicionarTarefa={
            mockAdicionar
          }
        />
      );

      fireEvent.click(
        screen.getByText(
          "Adicionar"
        )
      );

      expect(
        mockAdicionar
      ).not.toHaveBeenCalled();
    }
  );
});