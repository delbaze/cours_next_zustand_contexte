import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { API_URL, type Produit } from "@/lib/api";

type Props = { params: Promise<{ id: string }> };

export default async function PageProduit({ params }: Props) {
  const { id } = await params;
  const reponse = await fetch(`${API_URL}/products/${id}`, { cache: "no-store" });
  if (!reponse.ok) notFound();
  const produit: Produit = await reponse.json();

  return <ProductDetail produitInitial={produit} />;
}
