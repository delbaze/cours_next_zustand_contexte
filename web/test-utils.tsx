import type { ReactElement, ReactNode } from "react";
import { render } from "@testing-library/react";
import { SWRConfig } from "swr";
import Providers from "@/app/providers";

// Chaque test reçoit un cache SWR vide.
export function rendreAvecProviders(ui: ReactElement) {
  function Enveloppe({ children }: { children: ReactNode }) {
    return (
      <SWRConfig value={{ provider: () => new Map(), dedupingInterval: 0 }}>
        <Providers>{children}</Providers>
      </SWRConfig>
    );
  }
  return render(ui, { wrapper: Enveloppe });
}