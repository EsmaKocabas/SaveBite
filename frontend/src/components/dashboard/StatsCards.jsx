
import { useProducts } from "../../context/ProductContext";
import { useNavigate } from "react-router-dom";

import {
    Archive,
    CircleAlert,
    Clock,
    Leaf
} from "lucide-react";

function StatsCards() {

    const { stats } = useProducts();

    const navigate = useNavigate();

    const handleStatClick = (type) => {

        if (type === "total") {

            navigate("/pantry");

            return;

        }

        navigate(`/expiry-radar?status=${type}`);

    };

    const cards = [
        {
            title: "Toplam Ürün",
            value: stats.total,
            description: "Kilerindeki tüm ürünler",
            icon: Archive,
            type: "total"
        },
        {
            title: "Acil Tüketilmeli",
            value: stats.urgent,
            description: "0–2 gün kaldı",
            icon: CircleAlert,
            type: "urgent"
        },
        {
            title: "SKT Yaklaşıyor",
            value: stats.warning,
            description: "3–7 gün kaldı",
            icon: Clock,
            type: "warning"
        },
        {
            title: "Taze Ürünler",
            value: stats.fresh,
            description: "8 gün ve üzeri",
            icon: Leaf,
            type: "fresh"
        }
    ];

    return (
        <section className="stats-grid">

            {cards.map(({
                title,
                value,
                description,
                icon: Icon,
                type
            }) => (

                <div
                    key={type}
                    className="stat-card"
                    role="button"
                    tabIndex={0}
                    onClick={() => handleStatClick(type)}
                    onKeyDown={(event) => {

                        if (
                            event.key === "Enter" ||
                            event.key === " "
                        ) {

                            event.preventDefault();

                            handleStatClick(type);

                        }

                    }}
                >

                    <div className={`stat-icon ${type}`}>

                        <Icon
                            size={23}
                            strokeWidth={1.8}
                        />

                    </div>

                    <div className="stat-content">

                        <h3>{title}</h3>

                        <strong>{value}</strong>

                        <p>{description}</p>

                    </div>

                </div>

            ))}

        </section>
    );
}

export default StatsCards;
