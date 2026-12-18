"use client";

import { formaterPrix } from "@/lib/format";
import { usePanier } from "./PanierStoreProvider";
import { selectMontant, selectNombreArticles } from "@/lib/panier-store";

export default function CartSummary() {
  const nombre = usePanier(selectNombreArticles);
  const montant = usePanier(selectMontant);


  return (
    <aside className="resume-panier">
      <h2>Panier</h2>
      <p>{nombre} article(s)</p>
      <p>Total : {formaterPrix(montant)}</p>
    </aside>
  );
}
