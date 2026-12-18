"use client";

import { useState } from "react";
import CartSummary from "./CartSummary";

export default function PanneauPanier() {
  const [codePromo, setCodePromo] = useState("");

  return (
    <div className="panneau-panier">
      <CartSummary />
      <label>
        Code promo
        <input value={codePromo} onChange={(e) => setCodePromo(e.target.value)} />
      </label>
    </div>
  );
}