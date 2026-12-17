import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import CartSummary from "./CartSummary";
import { AppContext, type AppContextValue } from "@/app/providers";
import { produitsDeTest } from "@/mocks/donnees";

describe("CartSummary", () => {
  it("affiche le nombre d'articles et le total", () => {
    const valeur = {
      panier: [
        { produit: produitsDeTest[0], quantite: 2 },
        { produit: produitsDeTest[2], quantite: 1 },
      ],
    } as AppContextValue;

    render(
      <AppContext.Provider value={valeur}>
        <CartSummary />
      </AppContext.Provider>,
    );

    expect(screen.getByText("3 article(s)")).toBeInTheDocument();
    expect(screen.getByText(/105,00/)).toBeInTheDocument();
  });
});