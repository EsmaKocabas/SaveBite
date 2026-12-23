
import { getProductStatus } from "./productUtils";

export function normalizeName(value) {
    return String(value ?? "")
        .toLocaleLowerCase("tr-TR")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/ı/g, "i")
        .trim();
}

function isIngredientMatch(productName, ingredientName) {
    const product = normalizeName(productName);
    const ingredient = normalizeName(ingredientName);

    if (!product || !ingredient) {
        return false;
    }

    return (
        product === ingredient ||
        product.startsWith(`${ingredient} `) ||
        product.endsWith(` ${ingredient}`)
    );
}

export function calculateRecipeMatch(recipe, products) {

    const availableProducts = products.filter((product) => {
        const status = getProductStatus(product.expiryDate);

        return (
            status.type !== "expired" &&
            Number(product.quantity) > 0
        );
    });

    const availableIngredients = [];
    const missingIngredients = [];
    const priorityIngredients = [];

    recipe.ingredients.forEach((ingredient) => {

        const matchedProducts = availableProducts.filter(
            (product) => isIngredientMatch(
                product.name,
                ingredient.name
            )
        );

        if (matchedProducts.length > 0) {

            availableIngredients.push(ingredient);

            const priorityProduct = matchedProducts.some(
                (product) => {
                    const status = getProductStatus(
                        product.expiryDate
                    );

                    return (
                        status.type === "urgent" ||
                        status.type === "warning"
                    );
                }
            );

            if (priorityProduct) {
                priorityIngredients.push(ingredient);
            }

        } else {

            missingIngredients.push(ingredient);

        }

    });

    const matchPercentage = recipe.ingredients.length > 0
        ? Math.round(
            availableIngredients.length /
            recipe.ingredients.length * 100
        )
        : 100;

    return {
        ...recipe,
        availableIngredients,
        missingIngredients,
        priorityIngredients,
        matchPercentage,
        canCook: missingIngredients.length === 0,
        preventsWaste: priorityIngredients.length > 0
    };
}

export function enrichRecipes(recipes, products) {

    return recipes.map((recipe) =>
        calculateRecipeMatch(recipe, products)
    );

}

export function calculateRecipeStats(recipes) {

    return {
        total: recipes.length,
        canCook: recipes.filter(
            (recipe) => recipe.canCook
        ).length,
        preventsWaste: recipes.filter(
            (recipe) => recipe.preventsWaste
        ).length
    };

}

export function filterRecipes(recipes, filters) {

    const search = normalizeName(filters.search);

    const filteredRecipes = recipes.filter((recipe) => {

        const matchesSearch =
            normalizeName(recipe.name).includes(search) ||
            normalizeName(recipe.description).includes(search) ||
            recipe.ingredients.some((ingredient) =>
                normalizeName(ingredient.name).includes(search)
            );

        const matchesCategory =
            filters.category === "all" ||
            recipe.category === filters.category;

        let matchesType = true;

        switch (filters.type) {

            case "can-cook":
                matchesType = recipe.canCook;
                break;

            case "zero-waste":
                matchesType = recipe.preventsWaste;
                break;

            case "quick":
                matchesType = recipe.duration <= 15;
                break;

            default:
                let matchesType;
        }

        return (
            matchesSearch &&
            matchesCategory &&
            matchesType
        );

    });

    return filteredRecipes.sort((a, b) => {

        switch (filters.sort) {

            case "duration-asc":
                return a.duration - b.duration;

            case "duration-desc":
                return b.duration - a.duration;

            case "name-asc":
                return a.name.localeCompare(b.name, "tr");

            case "priority":
                return (
                    b.priorityIngredients.length -
                    a.priorityIngredients.length ||
                    b.matchPercentage - a.matchPercentage
                );

            case "match-desc":
            default:
                return (
                    b.matchPercentage - a.matchPercentage ||
                    b.priorityIngredients.length -
                    a.priorityIngredients.length
                );

        }

    });

}
