import { describe, expect, it } from "vitest";
import { creerHistoriqueStore, TAILLE_HISTORIQUE } from "./historique-store";
import { produitsDeTest } from "@/mocks/donnees";

describe("store de l'historique", () => {
  it("place le dernier produit consulté en tête, sans doublon", () => {
    const store = creerHistoriqueStore();

    store.getState().consulter(produitsDeTest[0]);
    store.getState().consulter(produitsDeTest[1]);
    store.getState().consulter(produitsDeTest[0]);

    expect(store.getState().produits.map((p) => p.id)).toEqual([1, 2]);
  });

  it("ne garde que les derniers produits", () => {
    const store = creerHistoriqueStore();

    for (let id = 1; id <= 8; id++) {
      store.getState().consulter({ ...produitsDeTest[0], id });
    }

    expect(store.getState().produits).toHaveLength(TAILLE_HISTORIQUE);
    expect(store.getState().produits[0].id).toBe(8);
  });
});