import { API_URL, Produit } from "@/lib/api";
import Link from "next/link";

export default async function ProduitsSimilaires({
  categorie,
  idExclu,
}: {
  categorie: string;
  idExclu: number;
}) {

    await new Promise((resolve) => setTimeout(resolve, 3000));
  const response = await fetch(
    `${API_URL}/products?categorie=${encodeURIComponent(categorie)}`,
    { cache: "no-store" },
  );
  const produits: Produit[] = await response.json();

  const similaires = produits.filter((p) => p.id !== idExclu).slice(0, 5);

  return (
    <section>
      <h2>Produits similaires</h2>
      <ul>
        {similaires.map((p) => (
          <li key={p.id}>
            <Link href={`/produits/${p.id}`}>{p.nom}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
