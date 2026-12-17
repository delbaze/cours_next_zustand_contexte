import type { Metadata } from "next";
import type { ReactNode } from "react";
import Providers from "./providers";
import Header from "@/components/Header";
import ReactScan from "@/components/ReactScan";
import "./globals.css";

export const metadata: Metadata = {
  title: "Comptoir",
  description: "Back-office de la boutique Comptoir",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      {process.env.NODE_ENV === "development" && <ReactScan />}
      <body>
        <Providers>
          <Header />
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
