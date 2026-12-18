import { createStore } from "zustand/vanilla";
import type { Produit } from "./api";

export const TAILLE_HISTORIQUE = 5;

export type HistoriqueEtat = {
  produits: Produit[];
};

export type HistoriqueActions = {
  consulter: (produit: Produit) => void;
  effacer: () => void;
};

export type HistoriqueStore = HistoriqueEtat & HistoriqueActions;

export function creerHistoriqueStore(
  etatInitial: HistoriqueEtat = { produits: [] },
) {
  return createStore<HistoriqueStore>()((set) => ({
    ...etatInitial,
    consulter: (produit) =>
      set((etat) => ({
        produits: [
          produit,
          ...etat.produits.filter((p) => p.id !== produit.id),
        ].slice(0, TAILLE_HISTORIQUE),
      })),
    effacer: () => set({ produits: [] }),
  }));
}

export type HistoriqueStoreApi = ReturnType<typeof creerHistoriqueStore>;

export const selectConsulter = (etat: HistoriqueStore) => etat.consulter;
export const selectEffacer = (etat: HistoriqueStore) => etat.effacer;
export const selectProduits = (etat: HistoriqueStore) => etat.produits;
