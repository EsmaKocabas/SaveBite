import api from "./api";
import { normalizeRecipe } from "../utils/recipeUtils";

// Mevcut Axios istemcisinin baseURL ayarını koru.
export async function getRecipes({ signal } = {}) {
    const base = String(api.defaults?.baseURL ?? "").replace(/\/+$/, "");
    const path = /\/api$/i.test(base) ? "/recipes/search" : "/api/recipes/search";
    const recipes = new Map();
    let page = 1;

    while (true) {
        const response = await api.get(path, {
            params: { page, limit: 100 },
            signal
        });
        const body = response?.success !== undefined ? response : response.data;

        if (!body?.success || !Array.isArray(body.data)) {
            throw new Error(body?.message || "Tarifler yüklenemedi.");
        }

        for (const item of body.data) {
            const recipe = normalizeRecipe(item);
            if (recipe) recipes.set(recipe.id, recipe);
        }

        const totalPages = Number(body.pagination?.totalPages);
        if (!Number.isInteger(totalPages) || totalPages < 0 || totalPages > 1000) {
            throw new Error("Tarif API'sinden geçersiz sayfalama bilgisi geldi.");
        }
        if (page >= totalPages) break;
        if (body.data.length === 0) {
            throw new Error("Tarif sayfası eksik döndü. Yeniden dene.");
        }
        page++;
    }

    return [...recipes.values()];
}