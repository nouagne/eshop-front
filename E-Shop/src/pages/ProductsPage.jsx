// src/pages/ProductsPage.jsx
import React, { useEffect, useState, useMemo } from "react";
import { getProducts } from "../api/productsApi.js";
import { createOrder } from "../api/ordersApi.js";
import ProductList from "../components/ProductList.jsx";
import CartSummary from "../components/CartSummary.jsx";
import { v4 as uuidv4 } from 'uuid';

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [productsError, setProductsError] = useState(null);

  const [quantities, setQuantities] = useState({});

  const [isCreatingOrder, setIsCreatingOrder] = useState(false);
  const [orderError, setOrderError] = useState(null);
  const [orderSuccess, setOrderSuccess] = useState(null);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCartBumping, setIsCartBumping] = useState(false);

  const CUSTOMER_ID = uuidv4();

  useEffect(() => {
    async function fetchProducts() {
      try {
        setIsLoadingProducts(true);
        setProductsError(null);

        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Erreur lors du chargement des produits:", error);
        setProductsError(error.message || "Erreur inconnue.");
      } finally {
        setIsLoadingProducts(false);
      }
    }

    fetchProducts();
  }, []);

  // Ajout au panier : +1
  const handleAddToCart = (productId) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));

    // Animation du bouton panier
    setIsCartBumping(true);
    setTimeout(() => setIsCartBumping(false), 300);
  };

  // Incremente quantité depuis le panier
  const handleIncreaseItem = (productId) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
  };

  // Décrémente quantité, supprime si 0
  const handleDecreaseItem = (productId) => {
    setQuantities((prev) => {
      const current = prev[productId] || 0;
      if (current <= 1) {
        const { [productId]: _, ...rest } = prev;
        return rest;
      }
      return {
        ...prev,
        [productId]: current - 1,
      };
    });
  };

  // Supprime complètement un produit du panier
  const handleRemoveItem = (productId) => {
    setQuantities((prev) => {
      const { [productId]: _, ...rest } = prev;
      return rest;
    });
  };

  const totalItemsInCart = useMemo(() => {
    return Object.values(quantities).reduce((sum, qty) => sum + qty, 0);
  }, [quantities]);

  const openCart = () => {
    setOrderError(null);
    setOrderSuccess(null);
    setIsCartOpen(true);
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  const handleCreateOrder = async () => {
    setOrderError(null);
    setOrderSuccess(null);

    const items = Object.entries(quantities)
      .filter(([_, qty]) => qty > 0)
      .map(([productId, qty]) => ({
        productId,
        quantity: qty,
      }));

    if (items.length === 0) {
      setOrderError("Le panier est vide.");
      return;
    }

    const payload = {
      customerId: CUSTOMER_ID,
      items,
    };

    try {
      setIsCreatingOrder(true);

      const response = await createOrder(payload);

      setOrderSuccess("Commande créée avec succès !");
      console.log("Réponse de création de commande:", response);

      setQuantities({});
    } catch (error) {
      console.error("Erreur lors de la création de la commande:", error);
      setOrderError(error.message || "Erreur lors de la création de la commande.");
    } finally {
      setIsCreatingOrder(false);
    }
  };

  return (
    <>
      {/* NavBar */}
      <nav className="navbar navbar-expand navbar-dark bg-dark">
        <div className="container d-flex justify-content-between">
          <span className="navbar-brand">My E-Shop</span>

          <button
            type="button"
            className={
              "btn btn-outline-light position-relative " +
              (isCartBumping ? "cart-bump" : "")
            }
            onClick={openCart}
          >
            <span className="me-1" aria-hidden="true">
              🛒
            </span>
            <span>Panier</span>

            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              style={{ minWidth: "1.5rem" }}
            >
              {totalItemsInCart}
            </span>
          </button>
        </div>
      </nav>

      {/* Contenu principal */}
      <div className="container py-4">
        <h1 className="mb-4 text-center">Catalogue produits</h1>

        {isLoadingProducts && (
          <div className="d-flex justify-content-center my-5">
            <div className="spinner-border" role="status" aria-hidden="true"></div>
            <span className="ms-2">Chargement des produits...</span>
          </div>
        )}

        {productsError && (
          <div className="alert alert-danger" role="alert">
            Erreur lors du chargement des produits : {productsError}
          </div>
        )}

        {!isLoadingProducts && !productsError && (
          <ProductList products={products} onAddToCart={handleAddToCart} />
        )}
      </div>

      {/* Modale panier */}
      {isCartOpen && (
        <>
          <div
            className="modal fade show d-block"
            tabIndex="-1"
            role="dialog"
            aria-modal="true"
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Votre panier</h5>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Close"
                    onClick={closeCart}
                  ></button>
                </div>
                <div className="modal-body">
                  <CartSummary
                    products={products}
                    quantities={quantities}
                    onIncreaseItem={handleIncreaseItem}
                    onDecreaseItem={handleDecreaseItem}
                    onRemoveItem={handleRemoveItem}
                    onCreateOrder={handleCreateOrder}
                    isCreatingOrder={isCreatingOrder}
                    errorMessage={orderError}
                    successMessage={orderSuccess}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="modal-backdrop fade show"></div>
        </>
      )}
    </>
  );
}

export default ProductsPage;
