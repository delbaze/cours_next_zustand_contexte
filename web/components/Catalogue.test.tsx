import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import Catalogue from "./Catalogue";
import { rendreAvecProviders } from "@/test-utils";
import { serveur } from "@/mocks/serveur";
import { API_URL } from "@/lib/api";

describe("Catalogue", () => {
  it("affiche les produits reçus de l'API", async () => {
    rendreAvecProviders(<Catalogue />);

    expect(screen.getByText("Chargement du catalogue...")).toBeInTheDocument();
    expect(await screen.findByText("3 produit(s)")).toBeInTheDocument();
  });

  it("filtre la liste selon la recherche", async () => {
    rendreAvecProviders(<Catalogue />);
    await screen.findByText("3 produit(s)");

    await userEvent.type(screen.getByPlaceholderText("Rechercher un produit"), "lampe");

    expect(await screen.findByText("2 produit(s)")).toBeInTheDocument();
    expect(screen.queryByText("Tabouret Pro 2")).not.toBeInTheDocument();
  });

  it("affiche un message si l'API répond en erreur", async () => {
    serveur.use(http.get(`${API_URL}/products`, () => new HttpResponse(null, { status: 500 })));

    rendreAvecProviders(<Catalogue />);

    expect(await screen.findByText("Impossible de charger le catalogue.")).toBeInTheDocument();
  });
});