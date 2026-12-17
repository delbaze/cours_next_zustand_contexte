"use client";

import { useContext } from "react";
import { AppContext } from "@/app/providers";
import CartSummary from "@/components/CartSummary";
import { formaterPrix } from "@/lib/format";

export default function PagePanier() {
  const { panier, retirerDuPanier } = useContext(AppContext);

  return (
    <div className="catalogue">
      <section>
        <h1>Votre panier</h1>
        {panier.length === 0 && <p>Le panier est vide.</p>}
        <ul>
          {panier.map((ligne) => (
            <li key={ligne.produit.id} className="ligne-produit">
              <span>{ligne.produit.nom}</span>
              <span>x {ligne.quantite}</span>
              <span>{formaterPrix(ligne.produit.prix * ligne.quantite)}</span>
              <button onClick={() => retirerDuPanier(ligne.produit.id)}>Retirer</button>
            </li>
          ))}
        </ul>
      </section>
      <CartSummary />
    </div>
  );
}
