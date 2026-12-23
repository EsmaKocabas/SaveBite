import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { AuthProvider } from "./context/AuthContext";
import { ProductProvider } from "./context/ProductContext";
import { RecipeProvider } from "./context/RecipeContext";
import { ProductModalProvider } from "./context/ProductModalContext";

import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <ProductProvider>
        <RecipeProvider>
          <ProductModalProvider>
            <App />
          </ProductModalProvider>
        </RecipeProvider>
      </ProductProvider>
    </AuthProvider>
  </StrictMode>
);
