// src/components/CartSummary.jsx
import React from "react";

function CartSummary({
  products,
  quantities,
  onIncreaseItem,
  onDecreaseItem,
  onRemoveItem,
  onCreateOrder,
  isCreatingOrder,
  errorMessage,
  successMessage,
}) {
  const cartItems = products
    .map((product) => {
      const qty = quantities[product.id] || 0;
      if (qty <= 0) return null;
      const lineTotal = qty * product.price;
      return {
        id: product.id,
        name: product.name,
        quantity: qty,
        price: product.price,
        lineTotal,
      };
    })
    .filter(Boolean);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce((sum, item) => sum + item.lineTotal, 0);

  const isCartEmpty = cartItems.length === 0;

  const handleCreateOrderClick = () => {
    if (!isCartEmpty && !isCreatingOrder) {
      onCreateOrder();
    }
  };

  return (
    <div>
      {isCartEmpty ? (
        <p>Votre panier est vide.</p>
      ) : (
        <>
          <ul className="list-group mb-3">
            {cartItems.map((item) => (
              <li
                key={item.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div>
                  <div className="fw-semibold">{item.name}</div>
                  <small className="text-muted">
                    Prix unitaire : {item.price.toFixed(2)} EUR
                  </small>
                </div>

                <div className="d-flex align-items-center">
                  {/* Contrôles quantité */}
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary me-1"
                    onClick={() => onDecreaseItem(item.id)}
                  >
                    -
                  </button>
                  <span className="mx-1">{item.quantity}</span>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary me-3"
                    onClick={() => onIncreaseItem(item.id)}
                  >
                    +
                  </button>

                  {/* Total ligne */}
                  <span className="fw-bold me-3">
                    {item.lineTotal.toFixed(2)} EUR
                  </span>

                  {/* Supprimer */}
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => onRemoveItem(item.id)}
                    title="Supprimer du panier"
                  >
                    🗑
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="d-flex justify-content-between mb-3">
            <span>
              Articles : <strong>{totalItems}</strong>
            </span>
            <span>
              Total : <strong>{totalAmount.toFixed(2)} EUR</strong>
            </span>
          </div>
        </>
      )}

      {errorMessage && (
        <div className="alert alert-danger py-2" role="alert">
          {errorMessage}
        </div>
      )}

      {successMessage && (
        <div className="alert alert-success py-2" role="alert">
          {successMessage}
        </div>
      )}

      <button
        type="button"
        className="btn btn-primary"
        onClick={handleCreateOrderClick}
        disabled={isCartEmpty || isCreatingOrder}
      >
        {isCreatingOrder ? "Création de la commande..." : "Créer la commande"}
      </button>
    </div>
  );
}

export default CartSummary;
