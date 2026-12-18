"use client";

import { useEffect, useEffectEvent, useState } from "react";
import useSWR from "swr";
import { modifierProduit, Utilisateur, type Produit } from "@/lib/api";
import { formaterPrix } from "@/lib/format";
import { useHistorique } from "./HistoriqueStoreProvider";
import { selectConsulter } from "@/lib/historique-store";
import { usePanier } from "./PanierStoreProvider";
import { selectAjouter } from "@/lib/panier-store";
import Onglets from "./Onglets";

type Props = { produitInitial: Produit };

export default function ProductDetail({ produitInitial }: Props) {
  const ajouterAuPanier = usePanier(selectAjouter);
  const [error, setError] = useState<string | null>(null);
  const {
    data: produit,
    mutate,
    isLoading,
  } = useSWR<Produit>(`/products/${produitInitial.id}`, {
    fallbackData: produitInitial,
    onSuccess() {
      console.log("Je suis en succes");
    },
  });

  const { data: utilisateur } = useSWR<Utilisateur>("/me");
  const consulter = useHistorique(selectConsulter);
  const signalerVue = useEffectEvent((id: number) => {
    console.log(
      `Produit ${id} consulté par ${utilisateur ? utilisateur.nom : "un visiteur"} `,
    );
  });
  useEffect(() => {
    signalerVue(produitInitial.id);
  }, [produitInitial.id]);

  useEffect(() => {
    if (produit) consulter(produit);
  }, [produit, consulter]);

  if (!produit) return <p>Chargement du produit...</p>;

  const basculerFavori = async () => {
    const attendu = { ...produit, favori: !produit.favori }; // attendu c'est ce qu'on aimerait avoir comme modification de manière optimiste
    try {
      await mutate(modifierProduit(produit.id, { favori: attendu.favori }), {
        optimisticData: attendu, // dès l'appel du mutate, SWR remplace les données en cache par "attendu", donc le composant se rerend immédiatement
        rollbackOnError: true, // si modifierProduit rejette, SWR restaure automatiquement l'ancien produit dans le cache (donc le composant revient à son état précédent)
        populateCache: true, // quand la promesse réussit, SWR met dans le cache la valeur renvoyée par le serveur, à la place de "attendu"
        revalidate: false, // après le succes, SWR ne refait pas un GET pour recharger le produit, on fait confiance à ce qu'on vient de mettre dans le cache, ça évite une requête inutile
      });
    } catch {
      setError("La modification n'a pas pu être enregistrée");
    }
    // mutate();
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
      {error && <p role="alert">{error}</p>}

      <Onglets valeurParDefaut="description">
        <Onglets.Liste>
          <Onglets.Onglet valeur="description">Description</Onglets.Onglet>
          <Onglets.Onglet valeur="caracteristiques">
            Caractéristiques
          </Onglets.Onglet>
        </Onglets.Liste>
        <Onglets.Panneau valeur="description">
          <p>{produit.description}</p>
        </Onglets.Panneau>
        <Onglets.Panneau valeur="caracteristiques">
          <p>Catégorie : {produit.categorie}</p>
          <p>Prix : {formaterPrix(produit.prix)}</p>
          <p>Stock : {produit.stock}</p>
        </Onglets.Panneau>
      </Onglets>
    </article>
  );
}
