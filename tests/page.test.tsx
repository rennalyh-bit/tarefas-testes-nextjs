import {
  render,
  screen,
} from "@testing-library/react";

import Home from "@/app/page";

describe("Home", () => {
  it(
    "renderiza título",
    () => {
      render(<Home />);

      expect(
        screen.getByText(
          "Lista de Tarefas"
        )
      ).toBeInTheDocument();
    }
  );
});