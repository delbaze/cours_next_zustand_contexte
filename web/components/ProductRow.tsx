"use client";

import { memo } from "react";
import Link from "next/link";
import type { Produit } from "@/lib/api";
import { calculerDisponibilite, formaterPrix } from "@/lib/format";

type Props = {
  produit: Produit;
  onAjouter: (produit: Produit) => void;
};

function ProductRow({ produit, onAjouter }: Props) {
  const disponibilite = calculerDisponibilite(produit);

  return (
    <li className="ligne-produit">
      <Link href={`/produits/${produit.id}`}>{produit.nom}</Link>
      <span>{produit.categorie}</span>
      <span>{formaterPrix(produit.prix)}</span>
      <span>{disponibilite}</span>
      <button onClick={() => onAjouter(produit)} disabled={produit.stock === 0}>
        Ajouter
      </button>
    </li>
  );
}

export default memo(ProductRow);