import { http, HttpResponse } from "msw";
import { API_URL } from "@/lib/api";
import { produitsDeTest, utilisateurDeTest } from "./donnees";

export const handlers = [
  http.get(`${API_URL}/products`, () => HttpResponse.json(produitsDeTest)),
  http.get(`${API_URL}/products/:id`, ({ params }) => {
    const produit = produitsDeTest.find((p) => p.id === Number(params.id));
    return produit
      ? HttpResponse.json(produit)
      : new HttpResponse(null, { status: 404 });
  }),
  http.get(`${API_URL}/categories`, () =>
    HttpResponse.json(["Cuisine", "Bureau", "Jardin"]),
  ),
  http.get(`${API_URL}/me`, () => HttpResponse.json(utilisateurDeTest)),
];
