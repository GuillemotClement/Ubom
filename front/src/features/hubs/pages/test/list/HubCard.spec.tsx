import { beforeEach, describe, expect, it } from "vitest";
import HubCard from "../../list/components/HubCard";
import { render, screen } from "@testing-library/react";
import { buildHub } from "../hub.utils";
import { MemoryRouter } from "react-router";

describe("when HubCard is rendering", () => {
  describe("when hub is princpal", () => {
    const hub = buildHub({ isPrincipal: true });

    beforeEach(() => {
      render(
        <MemoryRouter>
          <HubCard hub={hub} />
        </MemoryRouter>,
      );
    });

    it("should not display button for setPrincipal", () => {
      expect(
        screen.queryByRole("button", { name: "Définir comme principal" }),
      ).not.toBeInTheDocument();
    });

    it("should display label", () => {
      expect(screen.getByText("Principal")).toBeInTheDocument();
    });
  });

  describe("when hub is not principal", () => {
    const hub = buildHub({ isPrincipal: false });

    beforeEach(() => {
      render(
        <MemoryRouter>
          <HubCard hub={hub} />
        </MemoryRouter>,
      );
    });

    it("should display button for set hub Principal", () => {
      expect(
        screen.queryByRole("button", { name: "Définir comme principal" }),
      ).toBeInTheDocument();
    });

    it("should not display label Principal", () => {
      expect(screen.queryByText("Principal")).not.toBeInTheDocument();
    });
  });
});
