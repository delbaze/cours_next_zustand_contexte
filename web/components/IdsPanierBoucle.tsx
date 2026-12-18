"use client"
import { usePanier } from "./PanierStoreProvider";
import { useShallow } from "zustand/react/shallow";

export default function IdsPanierBoucle() {
  const ids = usePanier(useShallow((etat) => etat.lignes.map((l) => l.produit.id)));
//   const { lignes, retirer } = usePanier((etat) => ({ lignes: etat.lignes, retirer: etat.retirer }));
//   const lignes = usePanier((etat) => etat.lignes);
//   const retirer = usePanier((etat) => etat.retirer);


// const a = [1, 3];
// const b = [1, 3];
// Object.is(a, b) => false

  return (
    <div>
      <p>Produits dans le panier : {ids.join(", ")}</p>
    </div>
  );
}
