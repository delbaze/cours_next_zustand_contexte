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
import { API_URL, type Produit, type Utilisateur } from "@/lib/api";
import { PanierStoreProvider } from "@/components/PanierStoreProvider";
import { HistoriqueStoreProvider } from "@/components/HistoriqueStoreProvider";

export type LignePanier = { produit: Produit; quantite: number };

export type AppContextValue = {
  utilisateur: Utilisateur | null;
  // theme: "clair" | "sombre";
  // basculerTheme: () => void;
  panier: readonly LignePanier[];
  ajouterAuPanier: (produit: Produit) => void;
  retirerDuPanier: (id: number) => void;
};

export const AppContext = createContext<AppContextValue>({} as AppContextValue);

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
  const [utilisateur, setUtilisateur] = useState<Utilisateur | null>(null);
  const [theme, setTheme] = useState<"clair" | "sombre">("clair");
  const [panier, setPanier] = useState<readonly LignePanier[]>([]);
  useEffect(() => {
    fetch(`${API_URL}/me`)
      .then((reponse) => reponse.json())
      .then(setUtilisateur);
  }, []);

  const ajouterAuPanier = useCallback((produit: Produit) => {
    //forme non compatible avec le memo, puisque panier vient de l'exterieur
    // const existante = panier.find((l) => l.produit.id === produit.id);
    // if (existante) {
    //   return panier.map((l) =>
    //     l.produit.id === produit.id ? { ...l, quantite: l.quantite + 1 } : l,
    //   );
    // }
    // setPanier([...panier, { produit, quantite: 1 }])

    setPanier((lignes) => {
      const existante = lignes.find((l) => l.produit.id === produit.id);
      if (existante) {
        return lignes.map((l) =>
          l.produit.id === produit.id ? { ...l, quantite: l.quantite + 1 } : l,
        );
      }
      return [...lignes, { produit, quantite: 1 }];
    });
  }, []);

  const retirerDuPanier = useCallback((id: number) => {
    setPanier((lignes) => lignes.filter((l) => l.produit.id !== id));
  }, []);

  const basculerTheme = useCallback(() => {
    setTheme((t) => (t === "clair" ? "sombre" : "clair"));
  }, []);

  const valeurTheme = useMemo(
    () => ({ theme, basculerTheme }),
    [theme, basculerTheme],
  );
  const valeurApp = useMemo(
    () => ({ utilisateur, panier, ajouterAuPanier, retirerDuPanier }),
    [utilisateur, panier, ajouterAuPanier, retirerDuPanier],
  );
  return (
    <ThemeContext value={valeurTheme}>
      <AppContext value={valeurApp}>
        <PanierStoreProvider>
          <HistoriqueStoreProvider>
            <div className={`theme-${theme}`}>{children}</div>
          </HistoriqueStoreProvider>
        </PanierStoreProvider>
      </AppContext>
    </ThemeContext>
  );
}
