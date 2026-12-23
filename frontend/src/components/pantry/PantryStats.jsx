
import {
    Package,
    AlertTriangle,
    Clock,
    Leaf
} from "lucide-react";

function PantryStats({ stats }) {

    const cards = [
        {
            id: 1,
            title: "Toplam Ürün",
            value: stats.total,
            icon: Package,
            type: "total"
        },
        {
            id: 2,
            title: "Acil Tüketilmeli",
            value: stats.urgent,
            icon: AlertTriangle,
            type: "urgent"
        },
        {
            id: 3,
            title: "SKT Yaklaşıyor",
            value: stats.warning,
            icon: Clock,
            type: "warning"
        },
        {
            id: 4,
            title: "Taze Ürünler",
            value: stats.fresh,
            icon: Leaf,
            type: "fresh"
        }
    ];

    return (
        <div className="pantry-stats-grid">

            {cards.map((card) => {
                const Icon = card.icon;

                return (
                    <div
                        key={card.id}
                        className={`pantry-stat-card ${card.type}`}
                    >

                        <div className="pantry-stat-icon">
                            <Icon size={24} />
                        </div>

                        <div className="pantry-stat-content">
                            <span>{card.title}</span>
                            <strong>{card.value}</strong>
                        </div>

                    </div>
                );
            })}

        </div>
    );
}

export default PantryStats;
