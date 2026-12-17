import type { Produit, Utilisateur } from "@/lib/api";

export const produitsDeTest: Produit[] = [
  {
    id: 1,
    nom: "Lampe Compact 1",
    categorie: "Cuisine",
    prix: 12.5,
    stock: 3,
    favori: false,
    description: "Une lampe.",
  },
  {
    id: 2,
    nom: "Tabouret Pro 2",
    categorie: "Bureau",
    prix: 49.9,
    stock: 0,
    favori: false,
    description: "Un tabouret.",
  },
  {
    id: 3,
    nom: "Lampe Grand 3",
    categorie: "Jardin",
    prix: 80,
    stock: 12,
    favori: true,
    description: "Une grande lampe.",
  },
];

export const utilisateurDeTest: Utilisateur = {
  id: 1,
  nom: "Camille Martin",
  email: "camille@comptoir.test",
};
