// src/components/ProductCard.jsx
import React from "react";

function ProductCard({ product, onAddToCart }) {
  const imageUrl = product.imageUrl || product.image;

  const handleAddClick = (e) => {
    // Effet ripple
    const button = e.currentTarget;

    const ripple = document.createElement("span");
    ripple.className = "ripple";

    const rect = button.getBoundingClientRect();
    ripple.style.left = e.clientX - rect.left + "px";
    ripple.style.top = e.clientY - rect.top + "px";

    button.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);

    // Action métier : ajout au panier
    onAddToCart(product.id);
  };

  return (
    <div className="card shadow-sm">
      <div className="row g-0 align-items-center">
        {imageUrl && (
          <div className="col-auto p-2 d-flex align-items-center justify-content-center">
            <img
              src={imageUrl}
              alt={product.name}
              className="rounded-start"
              style={{
                width: "100px",
                height: "100px",
                objectFit: "cover",
              }}
            />
          </div>
        )}

        <div className={imageUrl ? "col" : "col-12"}>
          <div className="card-body d-flex flex-column h-100">
            {/* Nom + bouton "Ajouter" alignés */}
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h5 className="card-title mb-0">{product.name}</h5>

              <button
                type="button"
                className="btn btn-add-to-cart"
                onClick={handleAddClick}
              >
                <span className="icon">🛒</span>
                <span>Ajouter</span>
              </button>
            </div>

            {product.description && (
              <p className="card-text text-muted mb-2">
                {product.description}
              </p>
            )}

            <div className="d-flex justify-content-end">
              <span className="fw-bold">
                {product.price.toFixed(2)} {product.currency || "EUR"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
