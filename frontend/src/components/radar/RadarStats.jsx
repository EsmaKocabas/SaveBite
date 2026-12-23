
import {
    CalendarX,
    AlertTriangle,
    Clock,
    Leaf
} from "lucide-react";

import { useProducts } from "../../context/ProductContext";

function RadarStats() {

    const { stats } = useProducts();

    const radarStats = [
        {
            id: "expired",
            title: "Süresi Geçmiş",
            value: stats.expired,
            description: "Kontrol edilmesi gerekiyor",
            icon: CalendarX,
            type: "expired"
        },
        {
            id: "urgent",
            title: "Acil Tüketilmeli",
            value: stats.urgent,
            description: "0–2 gün kaldı",
            icon: AlertTriangle,
            type: "urgent"
        },
        {
            id: "warning",
            title: "SKT Yaklaşıyor",
            value: stats.warning,
            description: "3–7 gün kaldı",
            icon: Clock,
            type: "warning"
        },
        {
            id: "fresh",
            title: "Taze Ürünler",
            value: stats.fresh,
            description: "8 gün ve üzeri",
            icon: Leaf,
            type: "fresh"
        }
    ];

    return (
        <section className="radar-stats">

            {radarStats.map((stat) => {

                const Icon = stat.icon;

                return (
                    <article
                        key={stat.id}
                        className={`radar-stat-card ${stat.type}`}
                    >

                        <div className="radar-stat-icon">
                            <Icon size={24} />
                        </div>

                        <div className="radar-stat-content">

                            <h3>{stat.title}</h3>

                            <strong>{stat.value}</strong>

                            <p>{stat.description}</p>

                        </div>

                    </article>
                );
            })}

        </section>
    );
}

export default RadarStats;
