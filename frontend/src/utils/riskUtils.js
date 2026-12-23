// SKT API'si ve kiler tarihleri için ortak güvenli durum hesaplama.
// İki hesap farklıysa daha erken gün esas alınır.
export function isValidExpiryDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(value + "T00:00:00Z");
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function getRiskStatus(product, statusById) {
    if (!isValidExpiryDate(product.expiryDate)) {
        return { type: "unknown", days: null, label: "Tarih bilinmiyor" };
    }

    const [year, month, day] = product.expiryDate.split("-").map(Number);
    const today = new Date();
    const dateDays = (Date.UTC(year, month - 1, day) -
        Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())) / 86400000;
    const remoteDays = statusById?.get(String(product.id))?.daysRemaining;
    const days = Number.isInteger(remoteDays) ? Math.min(dateDays, remoteDays) : dateDays;
    const type = days < 0 ? "expired" : days <= 2 ? "urgent" : days <= 7 ? "warning" : "fresh";
    const label = days < 0 ? `${Math.abs(days)} gün önce süresi doldu` :
        days === 0 ? "Bugün son gün" : `${days} gün kaldı`;
    return { type, days, label };
}

export function getRiskOverview(products, statusById) {
    const stats = { urgent: 0, warning: 0, expired: 0 };
    const atRisk = [];

    for (const product of products) {
        const risk = getRiskStatus(product, statusById);
        if (["urgent", "warning", "expired"].includes(risk.type)) {
            stats[risk.type]++;
            atRisk.push({ ...product, risk });
        }
    }

    atRisk.sort((a, b) => a.risk.days - b.risk.days);
    return { stats, atRisk };
}
