"use client";

import {
  createContext,
  useEffect,
  useState,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
} from "react";
import {  fetcher, type Produit } from "@/lib/api";
import { PanierStoreProvider } from "@/components/PanierStoreProvider";
import { HistoriqueStoreProvider } from "@/components/HistoriqueStoreProvider";
import { SWRConfig } from "swr";

export type LignePanier = { produit: Produit; quantite: number };


type Theme = "clair" | "sombre";
type ThemeValue = { theme: Theme; basculerTheme: () => void };

const ThemeContext = createContext<ThemeValue | null>(null);

export function useTheme(): ThemeValue {
  const valeur = useContext(ThemeContext);
  if (!valeur) {
    throw new Error("useTheme doit être utilisé à l'interieur de Providers");
  }
  return valeur;
}

export default function Providers({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"clair" | "sombre">("clair");
  const basculerTheme = useCallback(() => {
    setTheme((t) => (t === "clair" ? "sombre" : "clair"));
  }, []);

  const valeurTheme = useMemo(
    () => ({ theme, basculerTheme }),
    [theme, basculerTheme],
  );

  return (
    <SWRConfig value={{ fetcher }}>
      <ThemeContext value={valeurTheme}>
        {/* <AppContext value={valeurApp}> */}
        <PanierStoreProvider>
          <HistoriqueStoreProvider>
            <div className={`theme-${theme}`}>{children}</div>
          </HistoriqueStoreProvider>
        </PanierStoreProvider>
        {/* </AppContext> */}
      </ThemeContext>
    </SWRConfig>
  );
}
