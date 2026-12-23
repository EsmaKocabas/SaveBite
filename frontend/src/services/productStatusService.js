import api from "./api";

// Bu uç nokta ortak kayıtları da döndürebilir. Yalnızca /products
// üzerinden oturum sahibine ait olduğu doğrulanan ID'ler kullanılır.
export async function getProductStatuses(products, { signal } = {}) {
    const ownIds = new Set(products.map((product) => String(product.id)));
    if (!ownIds.size) return new Map();

    const response = await api.get("/products/status", { signal });
    const body = response.data;

    if (!body?.success || !Array.isArray(body.data)) {
        throw new Error(body?.message || "SKT durumları alınamadı.");
    }

    const result = new Map();

    for (const item of body.data) {
        const id = String(item.id);
        if (!ownIds.has(id)) continue;
        const days = item.days_remaining;
        const expected = days <= 2 ? "RED" : days <= 7 ? "YELLOW" : "GREEN";

        if (typeof days !== "number" || !Number.isInteger(days) ||
            item.status !== expected) continue;

        result.set(id, { daysRemaining: days, status: item.status });
    }

    if (result.size !== ownIds.size) {
        throw new Error("Bazı ürünlerin SKT durum bilgisi alınamadı.");
    }

    return result;
}