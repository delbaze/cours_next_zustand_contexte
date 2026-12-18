"use client";

import { forwardRef, useEffect, useRef } from "react";

type Props = {
  valeur: string;
  onChange: (valeur: string) => void;
};
const SearchBar = forwardRef<HTMLInputElement, Props>(function SearchBar(
  { valeur, onChange },
  ref,
) {

  const afficherLaValeur = () => {
    console.log(ref?.current.value);
  }
  return (
    <>
      <input
        ref={ref}
        type="search"
        placeholder="Rechercher un produit"
        value={valeur}
        onChange={(evenement) => onChange(evenement.target.value)}
      />
      <button onClick={afficherLaValeur}>Console logger la valeur de l'input</button>
    </>
  );
});

export default SearchBar;
