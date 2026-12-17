// API REST du projet Comptoir.
// Aucune dépendance : seulement le module http de Node.js.
// Lancement : node server.mjs (port 4000 par défaut)

import http from "node:http";

const PORT = Number(process.env.PORT ?? 4000);
const LATENCE_MS = Number(process.env.LATENCE_MS ?? 300);

const categories = ["Cuisine", "Jardin", "Bureau", "Sport", "Musique"];
const adjectifs = ["Compact", "Robuste", "Léger", "Pro", "Classique", "Mini", "Grand", "Silencieux"];
const noms = ["Lampe", "Tabouret", "Carnet", "Ballon", "Casserole", "Arrosoir", "Casque", "Sac", "Tapis", "Horloge"];

// 500 produits générés de façon déterministe (mêmes données à chaque lancement).
const produits = Array.from({ length: 500 }, (_, i) => {
  const id = i + 1;
  return {
    id,
    nom: `${noms[i % noms.length]} ${adjectifs[(i * 7) % adjectifs.length]} ${id}`,
    categorie: categories[i % categories.length],
    prix: Math.round((5 + ((i * 37) % 200) + (i % 100) / 100) * 100) / 100,
    stock: (i * 13) % 25,
    favori: false,
    description: `Description détaillée du produit ${id}. Fabriqué avec soin, garanti deux ans.`,
  };
});

const utilisateur = { id: 1, nom: "Camille Martin", email: "camille@comptoir.test" };

function envoyer(res, statut, donnees) {
  res.writeHead(statut, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, PATCH, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(donnees === undefined ? "" : JSON.stringify(donnees));
}

function lireCorps(req) {
  return new Promise((resolve, reject) => {
    let brut = "";
    req.on("data", (morceau) => (brut += morceau));
    req.on("end", () => {
      try {
        resolve(brut ? JSON.parse(brut) : {});
      } catch (erreur) {
        reject(erreur);
      }
    });
  });
}

async function router(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const segments = url.pathname.split("/").filter(Boolean);

  if (req.method === "OPTIONS") return envoyer(res, 204);

  // GET /products?q=texte&categorie=Cuisine
  if (req.method === "GET" && segments[0] === "products" && segments.length === 1) {
    const q = (url.searchParams.get("q") ?? "").toLowerCase();
    const categorie = url.searchParams.get("categorie");
    const resultat = produits.filter(
      (p) => p.nom.toLowerCase().includes(q) && (!categorie || p.categorie === categorie),
    );
    return envoyer(res, 200, resultat);
  }

  // GET /products/:id
  if (req.method === "GET" && segments[0] === "products" && segments.length === 2) {
    const produit = produits.find((p) => p.id === Number(segments[1]));
    return produit ? envoyer(res, 200, produit) : envoyer(res, 404, { erreur: "Produit introuvable" });
  }

  // PATCH /products/:id  (corps JSON : { "favori": true } par exemple)
  if (req.method === "PATCH" && segments[0] === "products" && segments.length === 2) {
    const produit = produits.find((p) => p.id === Number(segments[1]));
    if (!produit) return envoyer(res, 404, { erreur: "Produit introuvable" });
    const modifications = await lireCorps(req);
    Object.assign(produit, modifications, { id: produit.id });
    return envoyer(res, 200, produit);
  }

  // GET /categories
  if (req.method === "GET" && segments[0] === "categories") {
    return envoyer(res, 200, categories);
  }

  // GET /me
  if (req.method === "GET" && segments[0] === "me") {
    return envoyer(res, 200, utilisateur);
  }

  envoyer(res, 404, { erreur: "Route inconnue" });
}

http
  .createServer((req, res) => {
    // Latence simulée pour rendre visibles les états de chargement.
    setTimeout(() => {
      router(req, res).catch((erreur) => envoyer(res, 400, { erreur: String(erreur) }));
    }, LATENCE_MS);
  })
  .listen(PORT, () => {
    console.log(`API Comptoir sur http://localhost:${PORT}`);
  });
