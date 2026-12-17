"use client";

import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";

const CompteurContext = createContext<number>(0);
const SetCompteurContext = createContext<Dispatch<SetStateAction<number>>>(() => {});

export function CompteurProvider({ children }: { children: ReactNode }) {
  const [compteur, setCompteur] = useState(0);

  return (
    <SetCompteurContext.Provider value={setCompteur}>
      <CompteurContext.Provider value={compteur}>{children}</CompteurContext.Provider>
    </SetCompteurContext.Provider>
  );
}

export function useCompteur() {
  return useContext(CompteurContext);
}

export function useSetCompteur() {
  return useContext(SetCompteurContext);
}