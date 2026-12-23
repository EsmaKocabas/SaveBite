
import { useState } from "react";

import {
    useNavigate,
    useSearchParams
} from "react-router-dom";

import RecipesHeader from "../components/recipes/RecipesHeader";
import RecipeStats from "../components/recipes/RecipeStats";
import RecipeFilters from "../components/recipes/RecipeFilters";
import RecipeGrid from "../components/recipes/RecipeGrid";
import RecipeDetailModal from "../components/recipes/RecipeDetailModal";

import { useProducts } from "../context/ProductContext";
import { mockRecipes } from "../data/mockRecipes";

import {
    enrichRecipes,
    calculateRecipeStats,
    filterRecipes
} from "../utils/recipeUtils";

import "../styles/recipes.css";

const defaultFilters = {
    search: "",
    category: "all",
    type: "all",
    sort: "match-desc"
};

const validTypes = [
    "all",
    "can-cook",
    "zero-waste",
    "quick"
];

function Recipes() {

    const { products } = useProducts();

    const navigate = useNavigate();

    const [searchParams, setSearchParams] =
        useSearchParams();

    const [localFilters, setLocalFilters] = useState({
        search: "",
        category: "all",
        sort: "match-desc"
    });

    const requestedType = searchParams.get("type");

    const activeType = validTypes.includes(requestedType)
        ? requestedType
        : "all";

    const filters = {
        ...localFilters,
        type: activeType
    };

    const recipes = enrichRecipes(
        mockRecipes,
        products
    );

    const stats = calculateRecipeStats(recipes);

    const filteredRecipes = filterRecipes(
        recipes,
        filters
    );

    const categories = [
        ...new Set(
            mockRecipes.map((recipe) => recipe.category)
        )
    ];

    const selectedRecipeId = searchParams.get("recipe");

    const selectedRecipe = recipes.find(
        (recipe) => recipe.id === selectedRecipeId
    );

    const handleFilterChange = (updatedFilters) => {

        setLocalFilters({
            search: updatedFilters.search,
            category: updatedFilters.category,
            sort: updatedFilters.sort
        });

        if (updatedFilters.type !== activeType) {

            const params = new URLSearchParams(searchParams);

            if (updatedFilters.type === "all") {
                params.delete("type");
            } else {
                params.set("type", updatedFilters.type);
            }

            setSearchParams(params, {
                replace: true
            });

        }

    };

    const handleResetFilters = () => {
        handleFilterChange(defaultFilters);
    };

    const handleViewRecipe = (recipe) => {

        const params = new URLSearchParams(searchParams);

        params.set("recipe", recipe.id);

        setSearchParams(params);

    };

    const handleCloseRecipe = () => {

        const params = new URLSearchParams(searchParams);

        params.delete("recipe");

        setSearchParams(params, {
            replace: true
        });

    };

    const handleGoToPantry = () => {
        navigate("/pantry");
    };

    return (
        <div className="recipes-page">

            <RecipesHeader />

            <RecipeStats stats={stats} />

            <RecipeFilters
                filters={filters}
                categories={categories}
                onFilterChange={handleFilterChange}
                onReset={handleResetFilters}
            />

            <RecipeGrid
                recipes={filteredRecipes}
                onView={handleViewRecipe}
                onReset={handleResetFilters}
            />

            {selectedRecipe && (
                <RecipeDetailModal
                    recipe={selectedRecipe}
                    onClose={handleCloseRecipe}
                    onGoToPantry={handleGoToPantry}
                />
            )}

        </div>
    );
}

export default Recipes;
