// src/main.jsx
// Point d'entrée de l'application React.
// - Importe React et ReactDOM
// - Importe le CSS de Bootstrap (installé via npm)
// - Rend <App /> dans la div #root définie dans index.html

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/custom.css";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
