import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import RecipesHeader from "../components/recipes/RecipesHeader";
import RecipeStats from "../components/recipes/RecipeStats";
import RecipeFilters from "../components/recipes/RecipeFilters";
import RecipeGrid from "../components/recipes/RecipeGrid";
import RecipeDetailModal from "../components/recipes/RecipeDetailModal";
import RecipeLoadNotice from "../components/recipes/RecipeLoadNotice";

import { useRecipes } from "../context/RecipeContext";
import { filterRecipes } from "../utils/recipeUtils";

import "../styles/recipes.css";

const defaultFilters = { search: "", type: "all", sort: "match-desc" };
const validTypes = ["all", "can-cook", "zero-waste", "quick"];

function Recipes() {
    const { recipes, stats, isLoading, error, productsReady } = useRecipes();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const [localFilters, setLocalFilters] = useState({ search: "", sort: null });

    const requestedType = searchParams.get("type");
    const activeType = validTypes.includes(requestedType) ? requestedType : "all";
    const filters = {
        ...localFilters, type: activeType,
        sort: localFilters.sort ?? (activeType === "zero-waste" ? "priority" : "match-desc")
    };
    const matchingFilter = ["can-cook", "zero-waste"].includes(activeType);
    const recipesReady = !isLoading && !error;
    const filteredRecipes = filterRecipes(recipes, filters);

    const selectedRecipeId = searchParams.get("recipe");
    const selectedRecipe = recipesReady && recipes.find((recipe) => recipe.id === selectedRecipeId);

    const handleFilterChange = (updatedFilters) => {
        setLocalFilters({
            search: updatedFilters.search, sort: updatedFilters.type !== activeType && updatedFilters.type === "zero-waste"
                ? "priority" : updatedFilters.sort
        });
        const params = new URLSearchParams(searchParams);
        if (updatedFilters.type === "all") params.delete("type");
        else params.set("type", updatedFilters.type);
        params.delete("page");
        setSearchParams(params, { replace: true });
    };

    const handleViewRecipe = (recipe) => {
        const params = new URLSearchParams(searchParams);
        params.set("recipe", recipe.id);
        setSearchParams(params);
    };

    const handleCloseRecipe = () => {
        const params = new URLSearchParams(searchParams);
        params.delete("recipe");
        setSearchParams(params, { replace: true });
    };

    const pageSize = 12;
    const totalPages = Math.max(1, Math.ceil(filteredRecipes.length / pageSize));
    const requestedPage = Number(searchParams.get("page"));
    const page = Number.isInteger(requestedPage)
        ? Math.min(totalPages, Math.max(1, requestedPage))
        : 1;
    const visibleRecipes = filteredRecipes.slice((page - 1) * pageSize, page * pageSize);

    const handlePageChange = (nextPage) => {
        const params = new URLSearchParams(searchParams);
        if (nextPage === 1) params.delete("page");
        else params.set("page", String(nextPage));
        setSearchParams(params);
    };

    return (
        <div className="recipes-page">
            <RecipesHeader />
            <RecipeStats stats={stats} recipesReady={recipesReady} productsReady={productsReady} />

            <RecipeFilters
                filters={filters}
                onFilterChange={handleFilterChange}
                onReset={() => handleFilterChange(defaultFilters)}
            />

            <RecipeLoadNotice />
            <p className="recipe-source-note">
                Tarifler veri setinin özgün dilinde gösterilir. Uyum oranı yalnızca
                listelenen malzeme adlarına dayanır; tam malzeme listesini,
                miktarları ve hazırlama koşullarını doğrulamaz.
            </p>

            {recipesReady && (!matchingFilter || productsReady) && (
                <RecipeGrid
                    recipes={visibleRecipes}
                    total={filteredRecipes.length}
                    page={page}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                    onView={handleViewRecipe}
                    onReset={() => handleFilterChange(defaultFilters)}
                />
            )}

            {recipesReady && selectedRecipeId && !selectedRecipe && (
                <div className="recipe-data-state" role="status">
                    <span>İstenen tarif bulunamadı.</span>
                    <button type="button" className="recipe-secondary-button" onClick={handleCloseRecipe}>Kapat</button>
                </div>
            )}

            {selectedRecipe && (
                <RecipeDetailModal
                    key={selectedRecipe.id}
                    recipe={selectedRecipe}
                    onClose={handleCloseRecipe}
                    onGoToPantry={() => navigate("/pantry")}
                />
            )}
        </div>
    );
}

export default Recipes;