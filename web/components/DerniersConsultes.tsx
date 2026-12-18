"use client";

import Link from "next/link";
import { useHistorique } from "./HistoriqueStoreProvider";
import { selectEffacer, selectProduits } from "@/lib/historique-store";

export default function DerniersConsultes() {
  const produits = useHistorique(selectProduits);
  const effacer = useHistorique(selectEffacer);

  if (produits.length === 0) return null;

  return (
    <section className="derniers-consultes">
      <h2>Récemment consultés</h2>
      <ul>
        {produits.map((produit) => (
          <li key={produit.id}>
            <Link href={`/produits/${produit.id}`}>{produit.nom}</Link>
          </li>
        ))}
      </ul>
      <button onClick={effacer}>{"Effacer l'historique"}</button>
    </section>
  );
}