"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { useStore } from "zustand";
import {
  creerHistoriqueStore,
  type HistoriqueStore,
  type HistoriqueStoreApi,
} from "@/lib/historique-store";

const HistoriqueStoreContext = createContext<HistoriqueStoreApi | null>(null);

export function HistoriqueStoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(() => creerHistoriqueStore());
  return (
    <HistoriqueStoreContext.Provider value={store}>
      {children}
    </HistoriqueStoreContext.Provider>
  );
}

export function useHistorique<T>(selecteur: (etat: HistoriqueStore) => T): T {
  const store = useContext(HistoriqueStoreContext);
  if (!store) {
    throw new Error(
      "useHistorique doit être utilisé à l'intérieur de HistoriqueStoreProvider",
    );
  }
  return useStore(store, selecteur);
}
