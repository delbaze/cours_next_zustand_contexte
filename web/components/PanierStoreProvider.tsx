"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import { useStore } from "zustand";
import {
  creerPanierStore,
  etatInitialPanier,
  type PanierEtat,
  type PanierStore,
  type PanierStoreApi,
} from "@/lib/panier-store";

const PanierStoreContext = createContext<PanierStoreApi | null>(null);

type Props = {
  children: ReactNode;
  etatInitial?: PanierEtat;
};

export function PanierStoreProvider({
  children,
  etatInitial = etatInitialPanier,
}: Props) {
  const [store] = useState(() => creerPanierStore(etatInitial));

  return (
    <PanierStoreContext.Provider value={store}>
      {children}
    </PanierStoreContext.Provider>
  );
}

export function usePanier<T>(selecteur: (etat: PanierStore) => T): T {
  const store = useContext(PanierStoreContext);
  if (!store) {
    throw new Error(
      "usePanier doit être utilisé à l'intérieur de PanierStoreProvider",
    );
  }
  return useStore(store, selecteur);
}
