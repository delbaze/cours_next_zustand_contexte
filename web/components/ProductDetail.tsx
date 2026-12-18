"use client";

import { useContext, useEffect } from "react";
import useSWR from "swr";
import { API_URL, fetcher, type Produit } from "@/lib/api";
import { formaterPrix } from "@/lib/format";
import { useHistorique } from "./HistoriqueStoreProvider";
import { selectConsulter } from "@/lib/historique-store";
import { usePanier } from "./PanierStoreProvider";
import { selectAjouter } from "@/lib/panier-store";

type Props = { id: number };

export default function ProductDetail({ id }: Props) {
  const ajouterAuPanier = usePanier(selectAjouter);

  const { data: produit, mutate } = useSWR<Produit>(
    `${API_URL}/products/${id}`,
    fetcher,
  );

  const consulter = useHistorique(selectConsulter);

  useEffect(() => {
    if (produit) consulter(produit);
  }, [produit, consulter]);

  if (!produit) return <p>Chargement du produit...</p>;

  const basculerFavori = async () => {
    await fetch(`/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ favori: !produit.favori }),
    });
    mutate();
  };

  return (
    <article className="fiche-produit">
      <h1>{produit.nom}</h1>
      <p>{produit.description}</p>
      <p>
        {produit.categorie} - {formaterPrix(produit.prix)} - {produit.stock} en
        stock
      </p>
      <button onClick={basculerFavori}>
        {produit.favori ? "Retirer des favoris" : "Ajouter aux favoris"}
      </button>
      <button
        onClick={() => ajouterAuPanier(produit)}
        disabled={produit.stock === 0}
      >
        Ajouter au panier
      </button>
    </article>
  );
}
