
export function getRemainingDays(expiryDate) {
    const today = new Date();

    const [year, month, day] = expiryDate
        .split("-")
        .map(Number);

    const todayUTC = Date.UTC(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    const expiryUTC = Date.UTC(year, month - 1, day);

    return Math.round(
        (expiryUTC - todayUTC) / (1000 * 60 * 60 * 24)
    );
}

export function getProductStatus(expiryDate) {
    const days = getRemainingDays(expiryDate);

    if (days < 0) {
        return {
            type: "expired",
            label: "Süresi Geçmiş"
        };
    }

    if (days <= 2) {
        return {
            type: "urgent",
            label: "Acil Tüketilmeli"
        };
    }

    if (days <= 7) {
        return {
            type: "warning",
            label: "SKT Yaklaşıyor"
        };
    }

    return {
        type: "fresh",
        label: "Taze"
    };
}

export function formatDate(date) {
    return new Date(`${date}T00:00:00`).toLocaleDateString(
        "tr-TR",
        {
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );
}

export function getRemainingDaysText(expiryDate) {
    const days = getRemainingDays(expiryDate);

    if (days < 0) {
        return `${Math.abs(days)} gün geçti`;
    }

    if (days === 0) {
        return "Bugün";
    }

    return `${days} gün kaldı`;
}

export function calculateProductStats(products) {
    const stats = {
        total: products.length,
        urgent: 0,
        warning: 0,
        fresh: 0,
        expired: 0
    };

    products.forEach((product) => {
        const status = getProductStatus(product.expiryDate);

        stats[status.type]++;
    });

    return stats;
}

export function filterProducts(products, filters) {
    let result = [...products];

    const search = filters.search
        .trim()
        .toLocaleLowerCase("tr-TR");

    if (search) {
        result = result.filter((product) =>
            product.name
                .toLocaleLowerCase("tr-TR")
                .includes(search)
        );
    }

    if (filters.category !== "all") {
        result = result.filter(
            (product) => product.category === filters.category
        );
    }

    if (filters.status !== "all") {
        result = result.filter(
            (product) =>
                getProductStatus(product.expiryDate).type ===
                filters.status
        );
    }

    switch (filters.sort) {
        case "expiry-asc":
            result.sort((a, b) =>
                a.expiryDate.localeCompare(b.expiryDate)
            );
            break;

        case "expiry-desc":
            result.sort((a, b) =>
                b.expiryDate.localeCompare(a.expiryDate)
            );
            break;

        case "name-asc":
            result.sort((a, b) =>
                a.name.localeCompare(b.name, "tr")
            );
            break;

        case "name-desc":
            result.sort((a, b) =>
                b.name.localeCompare(a.name, "tr")
            );
            break;

        case "newest":
            result.sort((a, b) =>
                b.addedDate.localeCompare(a.addedDate)
            );
            break;

        default:
            break;
    }

    return result;
}
