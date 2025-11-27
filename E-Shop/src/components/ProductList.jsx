// src/components/ProductList.jsx
// Affiche les produits comme une colonne de cartes, une par ligne.
// Quand on clique sur "Ajouter au panier", on appelle onAddToCart(productId).

import React from "react";
import ProductCard from "./ProductCard.jsx";

function ProductList({ products, onAddToCart }) {
  if (!products || products.length === 0) {
    return <p>Aucun produit disponible.</p>;
  }

  return (
    <div className="d-flex flex-column gap-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

export default ProductList;
