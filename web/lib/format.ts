import type { Produit } from "./api";

export function formaterPrix(prix: number): string {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(prix);
}

// Simule un calcul coûteux (environ 0,2 ms par produit),
// pour que le coût des rendus soit visible dans les outils de mesure.
export function calculerDisponibilite(produit: Produit): string {
  const fin = performance.now() + 0.2;
  while (performance.now() < fin) {
    // attente active volontaire
  }
  if (produit.stock === 0) return "Rupture";
  if (produit.stock < 5) return "Stock faible";
  return "En stock";
}
