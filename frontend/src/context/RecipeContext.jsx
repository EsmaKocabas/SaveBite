import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "./AuthContext";
import { useProducts } from "./ProductContext";
import { getRecipes } from "../services/recipeService";
import { calculateRecipeStats, enrichRecipes } from "../utils/recipeUtils";

const RecipeContext = createContext(null);

export function RecipeProvider({ children }) {
    const { isAuthenticated } = useAuth();
    const {
        products,
        isLoading: productLoading,
        error: productError,
        refreshProducts,
        statusById,
        statusLoading
    } = useProducts();

    const [sourceRecipes, setSourceRecipes] = useState([]);
    const [isLoading, setIsLoading] = useState(isAuthenticated);
    const [error, setError] = useState("");
    const [reloadCount, setReloadCount] = useState(0);

    useEffect(() => {
        if (!isAuthenticated) return;
        const controller = new AbortController();

        getRecipes({ signal: controller.signal })
            .then((data) => {
                if (!controller.signal.aborted) {
                    setSourceRecipes(data);
                    setError("");
                }
            })
            .catch((requestError) => {
                if (!controller.signal.aborted) {
                    setError(requestError.response?.data?.message ||
                        requestError.message || "Tarifler yüklenemedi.");
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) setIsLoading(false);
            });

        return () => controller.abort();
    }, [isAuthenticated, reloadCount]);

    const refreshRecipes = () => {
        setIsLoading(true);
        setError("");
        setReloadCount((count) => count + 1);
    };

    const productsReady = isAuthenticated && !productLoading && !productError && !statusLoading;

    const recipes = useMemo(() =>
        enrichRecipes(sourceRecipes, products, productsReady, statusById),
        [sourceRecipes, products, productsReady, statusById]
    );

    const stats = useMemo(() => calculateRecipeStats(recipes), [recipes]);

    return (
        <RecipeContext.Provider value={{
            recipes, stats, isLoading, error, refreshRecipes,
            productLoading: productLoading || statusLoading, productError, productsReady, refreshProducts
        }}>
            {children}
        </RecipeContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useRecipes() {
    const context = useContext(RecipeContext);
    if (!context) throw new Error("useRecipes, RecipeProvider içerisinde kullanılmalıdır.");
    return context;
}
