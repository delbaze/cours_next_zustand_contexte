"use client";

import { createContext, useContext, useId, useMemo, useState, type ReactNode } from "react";

type OngletsValue = {
  actif: string;
  activer: (valeur: string) => void;
  idBase: string;
};

const OngletsContext = createContext<OngletsValue | null>(null);

function useOnglets(): OngletsValue {
  const valeur = useContext(OngletsContext);
  if (!valeur) {
    throw new Error("Les composants Onglets.Liste, Onglets.Onglet et Onglets.Panneau doivent être placés dans Onglets");
  }
  return valeur;
}

type OngletsProps = {
  children: ReactNode;
  valeurParDefaut?: string;
  valeur?: string;
  onChange?: (valeur: string) => void;
};

function Onglets({ children, valeurParDefaut = "", valeur, onChange }: OngletsProps) {
  const [valeurInterne, setValeurInterne] = useState(valeurParDefaut);
  const controle = valeur !== undefined;
  const actif = controle ? valeur : valeurInterne;
  const idBase = useId();

  const contexte = useMemo(
    () => ({
      actif,
      activer: (nouvelle: string) => {
        if (!controle) {
          setValeurInterne(nouvelle);
        }
        onChange?.(nouvelle);
      },
      idBase,
    }),
    [actif, controle, onChange, idBase],
  );

  return (
    <OngletsContext.Provider value={contexte}>
      <div className="onglets">{children}</div>
    </OngletsContext.Provider>
  );
}

function Liste({ children }: { children: ReactNode }) {
  return (
    <div role="tablist" className="onglets-liste">
      {children}
    </div>
  );
}

function Onglet({ valeur, children }: { valeur: string; children: ReactNode }) {
  const { actif, activer, idBase } = useOnglets();
  const selectionne = actif === valeur;

  return (
    <button
      type="button"
      role="tab"
      id={`${idBase}-onglet-${valeur}`}
      aria-selected={selectionne}
      aria-controls={`${idBase}-panneau-${valeur}`}
      className={selectionne ? "onglet onglet-actif" : "onglet"}
      onClick={() => activer(valeur)}
    >
      {children}
    </button>
  );
}

function Panneau({ valeur, children }: { valeur: string; children: ReactNode }) {
  const { actif, idBase } = useOnglets();
  if (actif !== valeur) return null;

  return (
    <div role="tabpanel" id={`${idBase}-panneau-${valeur}`} aria-labelledby={`${idBase}-onglet-${valeur}`}>
      {children}
    </div>
  );
}

Onglets.Liste = Liste;
Onglets.Onglet = Onglet;
Onglets.Panneau = Panneau;

export default Onglets;
export { Liste as OngletsListe, Onglet as OngletsOnglet, Panneau as OngletsPanneau };