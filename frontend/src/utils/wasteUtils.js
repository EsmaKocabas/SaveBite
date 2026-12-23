
import { getProductStatus } from "./productUtils";

export function getAtRiskProducts(products) {

    return products
        .filter((product) => {

            const status = getProductStatus(
                product.expiryDate
            );

            return [
                "expired",
                "urgent",
                "warning"
            ].includes(status.type);

        })
        .sort((a, b) =>
            new Date(a.expiryDate) -
            new Date(b.expiryDate)
        );

}

export function calculateWasteStats(products, history) {

    const consumed = history.filter(
        (record) => record.outcome === "consumed"
    ).length;

    const wasted = history.filter(
        (record) => record.outcome === "wasted"
    ).length;

    const total = consumed + wasted;

    const atRisk = getAtRiskProducts(products).length;

    const recoveryRate = total > 0
        ? Math.round((consumed / total) * 100)
        : 0;

    return {
        consumed,
        wasted,
        total,
        atRisk,
        recoveryRate
    };

}

export function formatWasteDate(date) {

    return new Date(date).toLocaleDateString(
        "tr-TR",
        {
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

}

export function getWasteRemainingText(expiryDate) {

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const expiry = new Date(
        `${expiryDate}T00:00:00`
    );

    const days = Math.round(
        (expiry - today) / (1000 * 60 * 60 * 24)
    );

    if (days < 0) {

        return `${Math.abs(days)} gün önce süresi doldu`;

    }

    if (days === 0) {

        return "Bugün son gün";

    }

    return `${days} gün kaldı`;

}

export function filterWasteHistory(history, filters) {

    const search = filters.search
        .trim()
        .toLocaleLowerCase("tr-TR");

    return history
        .filter((record) => {

            const matchesSearch = record.name
                .toLocaleLowerCase("tr-TR")
                .includes(search);

            const matchesOutcome =
                filters.outcome === "all" ||
                record.outcome === filters.outcome;

            return matchesSearch && matchesOutcome;

        })
        .sort((a, b) => {

            if (filters.sort === "oldest") {

                return new Date(a.recordedAt) -
                    new Date(b.recordedAt);

            }

            return new Date(b.recordedAt) -
                new Date(a.recordedAt);

        });

}
