"use client";

import { useContext } from "react";
import Link from "next/link";
import { AppContext, useTheme } from "@/app/providers";
import Horloge from "./Horloge";
import { selectNombreArticles } from "@/lib/panier-store";
import { usePanier } from "./PanierStoreProvider";
export default function Header() {
  const {  theme, basculerTheme } = useTheme();
  const { utilisateur, panier} = useContext(AppContext);
  // const nombreArticles = panier.reduce((total, ligne) => total + ligne.quantite, 0);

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
