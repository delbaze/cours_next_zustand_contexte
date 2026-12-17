import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProductRow from "./ProductRow";
import { produitsDeTest } from "@/mocks/donnees";

describe("ProductRow", () => {
  it("affiche le nom, le prix et la disponibilité", () => {
    render(<ProductRow produit={produitsDeTest[0]} onAjouter={() => {}} />);

    expect(screen.getByRole("link", { name: "Lampe Compact 1" })).toHaveAttribute("href", "/produits/1");
    expect(screen.getByText(/12,50/)).toBeInTheDocument();
    expect(screen.getByText("Stock faible")).toBeInTheDocument();
  });

  it("appelle onAjouter au clic", async () => {
    const onAjouter = vi.fn();
    render(<ProductRow produit={produitsDeTest[0]} onAjouter={onAjouter} />);

    await userEvent.click(screen.getByRole("button", { name: "Ajouter" }));

    expect(onAjouter).toHaveBeenCalledTimes(1);
  });

  it("désactive le bouton quand le produit est en rupture", () => {
    render(<ProductRow produit={produitsDeTest[1]} onAjouter={() => {}} />);

    expect(screen.getByRole("button", { name: "Ajouter" })).toBeDisabled();
    expect(screen.getByText("Rupture")).toBeInTheDocument();
  });
});