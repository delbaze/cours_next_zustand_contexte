"use client";

import { useContext, useState, useMemo } from "react";
import useSWR from "swr";
import { API_URL, fetcher, type Produit } from "@/lib/api";
import ProductRow from "./ProductRow";
import SearchBar from "./SearchBar";
import CartSummary from "./CartSummary";
import { usePanier } from "./PanierStoreProvider";
import { selectAjouter } from "@/lib/panier-store";

export default function Catalogue() {
  const ajouterAuPanier = usePanier(selectAjouter);
  const [categorie, setCategorie] = useState(""); //  => [useState(""), useState("")]
  const [recherche, setRecherche] = useState("");

  const {
    data: produits,
    error,
    isLoading,
  } = useSWR<Produit[]>(`/products`, fetcher);
  const { data: categories } = useSWR<string[]>(
    `/categories`,
    fetcher,
  );

  const visibles = useMemo(
    () =>
      (produits ?? []).filter(
        (p) =>
          p.nom.toLowerCase().includes(recherche.toLowerCase()) &&
          (categorie === "" || p.categorie === categorie),
      ),
    [produits, recherche, categorie],
  );

  if (error) return <p>Impossible de charger le catalogue.</p>;
  if (isLoading || !produits) return <p>Chargement du catalogue...</p>;
  return (
    <div className="catalogue">
      <section>
        <div className="filtres">
          <SearchBar valeur={recherche} onChange={setRecherche} />
          <select
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
          >
            <option value="">Toutes les catégories</option>
            {categories?.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <p>{visibles.length} produit(s)</p>
        <ul className="liste-produits">
          {visibles.map((produit) => (
            <ProductRow
              key={produit.id}
              produit={produit}
              onAjouter={ajouterAuPanier}
            />
          ))}
        </ul>
      </section>
      <CartSummary />
    </div>
  );
}
