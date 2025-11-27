// src/api/productsApi.js
// Fonctions d'accès à la BFF pour tout ce qui concerne les produits.

import { BFF_BASE_URL } from "./config";

// Récupère la liste des produits depuis la BFF.
// Endpoint: GET /bff/products
export async function getProducts() {
  const response = await fetch(`${BFF_BASE_URL}/bff/products`);

  if (!response.ok) {
    // On lève une erreur pour que la page puisse afficher un message d'erreur.
    throw new Error(`Erreur lors de la récupération des produits (${response.status})`);
  }

  const data = await response.json();
  return data; // doit être un tableau de Product côté BFF
}