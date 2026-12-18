import { type Produit } from "@/lib/api";
import { memo, useMemo } from "react";
import ProductRow from "./ProductRow";

type Props = {
  produits: Produit[];
  recherche: string;
  categorie: string;
  onAjouter: (produit: Produit) => void;
};

function ListeProduits({ produits, recherche, categorie, onAjouter }: Props) {
  const visibles = (produits ?? []).filter(
    (p) =>
      p.nom.toLowerCase().includes(recherche.toLowerCase()) &&
      (categorie === "" || p.categorie === categorie),
  );

  return (
    <>
      <p>{visibles.length} produit(s)</p>
      <ul className="liste-produits">
        {visibles.map((produit) => (
          <ProductRow
            key={produit.id}
            produit={produit}
            onAjouter={onAjouter}
          />
        ))}
      </ul>
    </>
  );
}

export default memo(ListeProduits);
