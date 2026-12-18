"use client";

import { useContext } from "react";
import Link from "next/link";
import { useTheme } from "@/app/providers";
import Horloge from "./Horloge";
import { selectNombreArticles } from "@/lib/panier-store";
import { usePanier } from "./PanierStoreProvider";
import useSWR from "swr";
import { type Utilisateur } from "@/lib/api";
export default function Header() {
  const {  theme, basculerTheme } = useTheme();
  // const nombreArticles = panier.reduce((total, ligne) => total + ligne.quantite, 0);

  const {data: utilisateur}  = useSWR<Utilisateur>("/me")
  const nombreArticles = usePanier(selectNombreArticles);

  return (
    <header className="entete">
      <Link href="/" className="logo">
        Comptoir
      </Link>
      <Horloge />
      {/* <span className="horloge">{maintenant ? maintenant.toLocaleTimeString("fr-FR") : "--:--:--"}</span> */}
      <span>{utilisateur ? utilisateur.nom : "Chargement..."}</span>
      <Link href="/panier" prefetch={false}>Panier ({nombreArticles})</Link>
      <button onClick={basculerTheme}>Thème {theme === "clair" ? "sombre" : "clair"}</button>
    </header>
  );
}
