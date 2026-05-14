import {
  render,
  screen,
} from "@testing-library/react";

import Home from "@/app/page";

describe("Home", () => {
  it(
    "renderiza tarefas iniciais",
    async () => {
      const Page = await Home();

      render(Page);

      expect(
        screen.getByText(
          "Estudar Next.js"
        )
      ).toBeInTheDocument();

      expect(
        screen.getByText(
          "Aprender testes"
        )
      ).toBeInTheDocument();
    }
  );
});