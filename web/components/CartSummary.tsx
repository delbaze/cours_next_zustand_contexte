"use client";

import { useContext } from "react";
import { AppContext } from "@/app/providers";
import { formaterPrix } from "@/lib/format";

export default function CartSummary() {
  const { panier } = useContext(AppContext);

  const nombre = panier.reduce((total, ligne) => total + ligne.quantite, 0);
  const montant = panier.reduce(
    (total, ligne) => total + ligne.quantite * ligne.produit.prix,
    0,
  );

  return (
    <aside className="resume-panier">
      <h2>Panier</h2>
      <p>{nombre} article(s)</p>
      <p>Total : {formaterPrix(montant)}</p>
    </aside>
  );
}
