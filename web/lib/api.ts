export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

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

export async function fetcher<T>(url: string): Promise<T> {
  const reponse = await fetch(url);
  if (!reponse.ok) {
    throw new Error(`Erreur ${reponse.status} sur ${url}`);
  }
  return reponse.json() as Promise<T>;
}
