"use client";

import { useContext, useState } from "react";
import { AppContext } from "@/app/providers";

type Props = {
  valeur: string;
  onChange: (valeur: string) => void;
}
export default function SearchBar({valeur, onChange} : Props) {

  return (
    <input
      type="search"
      placeholder="Rechercher un produit"
      value={valeur}
      onChange={(evenement) => onChange(evenement.target.value)}
    />
  );
}
