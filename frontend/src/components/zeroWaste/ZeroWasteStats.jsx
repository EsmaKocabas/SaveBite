
import {
    Leaf,
    Trash2,
    Clock,
    TrendingUp
} from "lucide-react";

function ZeroWasteStats({ stats }) {

    const cards = [

        {
            title: "Tüketilen Ürünler",
            value: stats.consumed,
            description: "Değerlendirdiğin ürünler",
            icon: Leaf,
            type: "consumed"
        },

        {
            title: "İsraf Edilen Ürünler",
            value: stats.wasted,
            description: "İsraf olarak kaydedilenler",
            icon: Trash2,
            type: "wasted"
        },

        {
            title: "Değerlendirilmeyi Bekleyen",
            value: stats.atRisk,
            description: "SKT kontrolü gereken ürünler",
            icon: Clock,
            type: "risk"
        },

        {
            title: "Gıda Kurtarma Oranı",
            value: stats.total > 0
                ? `%${stats.recoveryRate}`
                : "—",
            description: "Kaydedilen işlemlere göre",
            icon: TrendingUp,
            type: "rate"
        }

    ];

    return (

        <section className="zw-stats">

            {cards.map((card) => {

                const Icon = card.icon;

                return (

                    <article
                        key={card.type}
                        className={`zw-stat-card ${card.type}`}
                    >

                        <div className="zw-stat-icon">
                            <Icon size={24} />
                        </div>

                        <h3>{card.title}</h3>

                        <strong>{card.value}</strong>

                        <p>{card.description}</p>

                    </article>

                );

            })}

        </section>

    );

}

export default ZeroWasteStats;
