import { createStore } from "zustand/vanilla";
import type { Produit } from "./api";
import { devtools } from "zustand/middleware";

export type LignePanier = { produit: Produit; quantite: number };

export type PanierEtat = {
  lignes: LignePanier[];
};

export type PanierAction = {
  ajouter: (produit: Produit) => void;
  retirer: (id: number) => void;
  vider: () => void;
};

export type PanierStore = PanierEtat & PanierAction;

export const etatInitialPanier: PanierEtat = { lignes: [] };

export function creerPanierStore(etatInitial: PanierEtat = etatInitialPanier) {
  return createStore<PanierStore>()(
    devtools((set) => ({
      ...etatInitial,
      ajouter: (produit) =>
        set((etat) => {
          const existante = etat.lignes.find(
            (l) => l.produit.id === produit.id,
          );
          if (existante) {
            return {
              lignes: etat.lignes.map((l) =>
                l.produit.id === produit.id
                  ? { ...l, quantite: l.quantite + 1 }
                  : l,
              ),
            };
          }

          return { lignes: [...etat.lignes, { produit, quantite: 1 }] }; // si le produit n'existait pas déjà, on garde les anciens produits, et on ajoute le nouveau, comme il vient d'ajouter au panier, on part du principe qu'il en veut 1
        }),
      retirer: (id) =>
        set((etat) => ({
          lignes: etat.lignes.filter((l) => l.produit.id !== id),
        })),
      vider: () => set({ lignes: [] }),
    })),
  );
}

export type PanierStoreApi = ReturnType<typeof creerPanierStore>;

// selecteurs : chaque composant ne s'abonne qu'à ce qu'il lit
export const selectNombreArticles = (etat: PanierStore) =>
  etat.lignes.reduce((total, ligne) => total + ligne.quantite, 0);
export const selectMontant = (etat: PanierStore) =>
  etat.lignes.reduce(
    (total, ligne) => total + ligne.quantite * ligne.produit.prix,
    0,
  );
export const selectAjouter = (etat: PanierStore) => etat.ajouter;
