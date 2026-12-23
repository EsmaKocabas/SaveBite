import { CircleAlert, Clock, CalendarX, ChefHat } from "lucide-react";

function ZeroWasteStats({ stats, recipeCount }) {
    const cards = [
        { title: "Acil Tüketilmeli", value: stats.urgent, description: "0–2 gün kaldı", icon: CircleAlert, type: "urgent" },
        { title: "SKT Yaklaşıyor", value: stats.warning, description: "3–7 gün kaldı", icon: Clock, type: "warning" },
        { title: "Süresi Geçmiş", value: stats.expired, description: "Tarif önerilerine dahil edilmez", icon: CalendarX, type: "expired" },
        { title: "SKT Öncelikli Tarif", value: recipeCount, description: "Malzeme adı eşleşmesine göre", icon: ChefHat, type: "recipes" }
    ];

    return (
        <section className="zw-stats">
            {cards.map(({ title, value, description, icon: Icon, type }) => (
                <article key={type} className={`zw-stat-card ${type}`}>
                    <div className="zw-stat-icon"><Icon size={24} /></div>
                    <h3>{title}</h3>
                    <strong>{value}</strong>
                    <p>{description}</p>
                </article>
            ))}
        </section>
    );
}

export default ZeroWasteStats;
