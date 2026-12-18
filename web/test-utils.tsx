import type { ReactElement, ReactNode } from "react";
import { render } from "@testing-library/react";
import { SWRConfig } from "swr";
import Providers from "@/app/providers";
import { PanierStoreProvider } from "./components/PanierStoreProvider";
import { HistoriqueStoreProvider } from "./components/HistoriqueStoreProvider";
import { PanierEtat } from "./lib/panier-store";

type Options = { panier?: PanierEtat };
// Chaque test reçoit un cache SWR vide.
export function rendreAvecProviders(
  ui: ReactElement,
  etatInitial: Options = {},
) {
  function Enveloppe({ children }: { children: ReactNode }) {
    return (
      <SWRConfig value={{ provider: () => new Map(), dedupingInterval: 0 }}>
        <PanierStoreProvider etatInitial={etatInitial.panier}>
          <HistoriqueStoreProvider>{children}</HistoriqueStoreProvider>
        </PanierStoreProvider>
      </SWRConfig>
    );
  }
  return render(ui, { wrapper: Enveloppe });
}
