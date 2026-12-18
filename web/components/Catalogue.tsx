"use client";

import Onglets, {
  OngletsListe,
  OngletsOnglet,
  OngletsPanneau,
} from "@/components/Onglets";
import { Activity, useState, useDeferredValue, useTransition, useRef } from "react";
import useSWR from "swr";
import { API_URL, fetcher, type Produit } from "@/lib/api";
import ProductRow from "./ProductRow";
import SearchBar from "./SearchBar";
import CartSummary from "./CartSummary";
import { usePanier } from "./PanierStoreProvider";
import { selectAjouter } from "@/lib/panier-store";
import ListeProduits from "./ListeProduits";
import PanneauPanier from "./PanneauPanier";
import Demo from "./Demo";
import Nom, { NomAvecBordure, NomAvecUtilisateur } from "./Nom";
import DemoRenderProps from "./DemoRenderProps";

export default function Catalogue() {
  const ajouterAuPanier = usePanier(selectAjouter);
  const [categorie, setCategorie] = useState(""); //  => [useState(""), useState("")]
  const [categorieFiltre, setCategorieFiltre] = useState(""); //  => [useState(""), useState("")]
  const [recherche, setRecherche] = useState("");
  const [panierVisible, setPanierVisible] = useState(true);

  const rechercheDifferee = useDeferredValue(recherche);

  const [enTransition, demarrerTransition] = useTransition();
  console.log("recherche", recherche);
  console.log("rechercheDifferee", rechercheDifferee);
  console.log(
    "categorie",
    categorie,
    "categorieFiltre",
    categorieFiltre,
    "enTransition",
    enTransition,
  );

  const inputRef = useRef(null);
  const {
    data: produits,
    error,
    isLoading,
  } = useSWR<Produit[]>(`/products`, fetcher);
  const { data: categories } = useSWR<string[]>(`/categories`, fetcher);

  
  const changerCategorie = (valeur: string) => {
    setCategorie(valeur); // ça c'est urgent, le menu affiche tout de suite le choix
    demarrerTransition(() => {
      setCategorieFiltre(valeur); // non urgence : la liste suit quand elle peut le faire
    });
  };


  if (error) return <p>Impossible de charger le catalogue.</p>;
  if (isLoading || !produits) return <p>Chargement du catalogue...</p>;
  const enRetard = recherche !== rechercheDifferee || enTransition;
  return (
    <div className="catalogue">
      <DemoRenderProps />
      {/* <Nom nom="toto"/> */}
      {/* <NomAvecBordure nom="tata"/> */}
      {/* <NomAvecUtilisateur/> */}
      <section>
        <div className="filtres">
          <SearchBar ref={inputRef} valeur={recherche} onChange={setRecherche} />
          <select
            value={categorie}
            onChange={(e) => changerCategorie(e.target.value)}
          >
            <option value="">Toutes les catégories</option>
            {categories?.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <button onClick={() => setPanierVisible((v) => !v)}>
            {panierVisible ? "Masquer le panier" : "Afficher le panier"}
          </button>
        </div>
        <div style={{ opacity: enRetard ? 0.5 : 1 }}>
          <ListeProduits
            categorie={categorieFiltre}
            produits={produits}
            recherche={rechercheDifferee}
            onAjouter={ajouterAuPanier}
          />
        </div>
      </section>
      <Activity mode={panierVisible ? "visible" : "hidden"}>
        <PanneauPanier />
      </Activity>
    </div>
  );
}
