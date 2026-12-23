import { getRiskStatus } from "./riskUtils";

export function normalizeName(value) {
    return String(value ?? "")
        .toLocaleLowerCase("tr-TR")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/ı/g, "i")
        .replace(/\s+/g, " ")
        .trim();
}

// Sadece açıkça aynı olan malzeme adlarını eşleştir.
// Örneğin "cooked rice" ve "rice" farklı kalır.
const groups = [
    ["spinach", "ıspanak"],
    ["olive", "olives", "zeytin"],
    ["sausage", "sausages", "sosis"],
    ["tomato", "tomatoes", "domates"],
    ["cherry tomato", "cherry tomatoes", "çeri domates"],
    ["carrot", "carrots", "havuç"],
    ["broccoli", "brokoli"],
    ["egg", "eggs", "yumurta"],
    ["apple", "apples", "elma"],
    ["milk", "süt"],
    ["yogurt", "yoghurt", "yoğurt"],
    ["strained yogurt", "süzme yoğurt"],
    ["chickpea", "chickpeas", "nohut"],
    ["cucumber", "cucumbers", "salatalık"],
    ["potato", "potatoes", "patates"],
    ["onion", "onions", "soğan"],
    ["garlic", "sarımsak"],
    ["lemon", "lemons", "limon"],
    ["chicken", "tavuk"],
    ["beef", "dana eti"],
    ["rice", "pirinç"],
    ["cooked rice", "pişmiş pirinç"],
    ["lentil", "lentils", "mercimek"],
    ["pasta", "makarna"],
    ["bread", "ekmek"],
    ["butter", "tereyağı"],
    ["olive oil", "zeytinyağı"],
    ["salt", "tuz"],
    ["sugar", "şeker"],
    ["flour", "un"],
    ["water", "su"],
    ["parsley", "maydanoz"],
    ["mint", "nane"],
    ["black pepper", "karabiber"]
];

const aliases = new Map(
    groups.flatMap(([key, ...names]) =>
        [key, ...names].map((name) => [normalizeName(name), key])
    )
);

function ingredientKey(value) {
    const normalized = normalizeName(value);
    return aliases.get(normalized) ?? normalized;
}

function uniqueIngredients(values) {
    if (!Array.isArray(values)) return [];
    const result = new Map();
    for (const value of values) {
        if (typeof value !== "string" || !value.trim()) continue;
        const name = value.trim();
        const key = ingredientKey(name);
        if (!result.has(key)) result.set(key, { name });
    }
    return [...result.values()];
}

export function normalizeRecipe(item) {
    if (item?.recipe_id == null || !String(item.recipe_id).trim()) return null;
    const name = typeof item.title === "string" ? item.title.trim() : "";
    if (!name) return null;

    const detailed = uniqueIngredients(item.detailed_ingredients);
    const duration = Number(item.prep_time_minutes);

    return {
        id: String(item.recipe_id),
        name,
        duration: Number.isFinite(duration) && duration > 0 ? duration : null,
        ingredients: detailed.length ? detailed : uniqueIngredients(item.matched_ingredients),
        instructions: Array.isArray(item.instructions)
            ? item.instructions.filter((step) => typeof step === "string" && step.trim()).map((step) => step.trim())
            : []
    };
}

export function calculateRecipeMatch(recipe, products, productsReady = true, statusById) {
    const availableIngredients = [];
    const missingIngredients = [];
    const priorityIngredients = [];
    const matchKnown = productsReady && recipe.ingredients.length > 0;
    let priorityScore = 0;
    let urgentMatches = 0;

    if (matchKnown) {
        const eligible = products
            .map((product) => ({ product, risk: getRiskStatus(product, statusById) }))
            .filter(({ product, risk }) =>
                Number.isFinite(Number(product.quantity)) &&
                Number(product.quantity) > 0 &&
                ["urgent", "warning", "fresh"].includes(risk.type)
            );

        for (const ingredient of recipe.ingredients) {
            const key = ingredientKey(ingredient.name);
            const matches = eligible.filter(({ product }) => {
                // Bilinen ürün adları kendi anlamıyla kalır.
                // Tanınmayan adlarda backend'in hazırladığı arama karşılığı kullanılabilir.
                const name = normalizeName(product.name);
                const alias = aliases.get(name);
                const lookup = normalizeName(product.ingredientLookup);
                return Boolean(key) && (
                    key === ingredientKey(name) ||
                    (!alias && lookup && key === ingredientKey(lookup))
                );
            });

            if (matches.length) {
                availableIngredients.push(ingredient);
                // Backend algoritmasının ağırlıkları, yalnızca SKT’si geçmemiş ve kullanıcıya
                // ait ad eşleşmelerine uygulanır; kurtarılan miktar tahmin edilmez.
                if (matches.some(({ risk }) => risk.type === "urgent")) {
                    priorityIngredients.push(ingredient);
                    priorityScore += 50;
                    urgentMatches++;
                } else if (matches.some(({ risk }) => risk.type === "warning")) {
                    priorityIngredients.push(ingredient);
                    priorityScore += 20;
                } else {
                    priorityScore += 5;
                }
            } else {
                missingIngredients.push(ingredient);
            }
        }
    }

    if (urgentMatches >= 2) priorityScore += 30;

    return {
        ...recipe,
        priorityScore,
        availableIngredients,
        missingIngredients,
        priorityIngredients,
        matchKnown,
        matchPercentage: matchKnown
            ? Math.round(100 * availableIngredients.length / recipe.ingredients.length)
            : null,
        // Yalnızca API'nin listelediği malzemeler için ad eşleşmesi:
        canCook: matchKnown && missingIngredients.length === 0,
        preventsWaste: matchKnown && priorityIngredients.length > 0
    };
}

export function enrichRecipes(recipes, products, productsReady = true, statusById) {
    return recipes.map((recipe) => calculateRecipeMatch(recipe, products, productsReady, statusById));
}

export function calculateRecipeStats(recipes) {
    return {
        total: recipes.length,
        canCook: recipes.filter((recipe) => recipe.canCook).length,
        preventsWaste: recipes.filter((recipe) => recipe.preventsWaste).length
    };
}

export function filterRecipes(recipes, filters) {
    const search = normalizeName(filters.search);
    const key = ingredientKey(search);
    return recipes.filter((recipe) => {
        const matchesSearch = !search ||
            normalizeName(recipe.name).includes(search) ||
            recipe.ingredients.some((ingredient) =>
                normalizeName(ingredient.name).includes(search) ||
                ingredientKey(ingredient.name) === key
            );

        const matchesType = filters.type === "can-cook" ? recipe.canCook :
            filters.type === "zero-waste" ? recipe.preventsWaste :
                filters.type === "quick" ? recipe.duration != null && recipe.duration <= 15 : true;
        return matchesSearch && matchesType;
    }).sort((a, b) => {
        if (filters.sort === "name-asc") return a.name.localeCompare(b.name, "tr");
        if (filters.sort === "duration-asc" || filters.sort === "duration-desc") {
            if (a.duration == null) return b.duration == null ? 0 : 1;
            if (b.duration == null) return -1;
            return filters.sort === "duration-asc" ? a.duration - b.duration : b.duration - a.duration;
        }
        const matchOrder = (b.matchPercentage ?? -1) - (a.matchPercentage ?? -1);
        const priorityOrder = (b.priorityScore ?? 0) - (a.priorityScore ?? 0);
        return (filters.sort === "priority" ? priorityOrder || matchOrder : matchOrder || priorityOrder)
            || a.name.localeCompare(b.name, "tr");
    });
}