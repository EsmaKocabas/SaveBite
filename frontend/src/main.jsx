
import { StrictMode } from "react";

import { createRoot } from "react-dom/client";

import { AuthProvider } from "./context/AuthContext";

import {
  ProductModalProvider
} from "./context/ProductModalContext";

import {
  ProductProvider
} from "./context/ProductContext";

import "./index.css";

import App from "./App.jsx";

createRoot(document.getElementById("root")).render(

  <StrictMode>

    <AuthProvider>

      <ProductProvider>

        <ProductModalProvider>

          <App />

        </ProductModalProvider>

      </ProductProvider>

    </AuthProvider>

  </StrictMode>

);
