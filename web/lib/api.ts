export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export type Produit = {
  id: number;
  nom: string;
  categorie: string;
  prix: number;
  stock: number;
  favori: boolean;
  description: string;
};

export type Utilisateur = {
  id: number;
  nom: string;
  email: string;
};

export async function fetcher<T>(chemin: string): Promise<T> {
  const reponse = await fetch(`${API_URL}${chemin}`);
  if (!reponse.ok) {
    throw new Error(`Erreur ${reponse.status} sur ${chemin}`);
  }
  return reponse.json() as Promise<T>;
}

export async function modifierProduit(
  id: number,
  modifications: Partial<Produit>,
): Promise<Produit> {
  const response = await fetch(`${API_URL}/products/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(modifications),
  });

  if (!response.ok) {
    throw new Error(`Erreur ${response.status} lors de la modification`);
  }

  return response.json() as Promise<Produit>;
}
