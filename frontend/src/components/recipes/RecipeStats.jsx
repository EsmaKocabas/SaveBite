
import { BookOpen, CircleCheck, Leaf } from "lucide-react";

function RecipeStats({ stats }) {

    const cards = [
        {
            title: "Toplam Tarif",
            value: stats.total,
            description: "Keşfedebileceğin tarifler",
            icon: BookOpen,
            type: "total"
        },
        {
            title: "Hazırlayabileceklerin",
            value: stats.canCook,
            description: "Ana malzemeleri kilerinde",
            icon: CircleCheck,
            type: "available"
        },
        {
            title: "İsraf Önleyici",
            value: stats.preventsWaste,
            description: "SKT yaklaşan malzemelerle",
            icon: Leaf,
            type: "waste"
        }
    ];

    return (
        <section className="recipe-stats">

            {cards.map((card) => {

                const Icon = card.icon;

                return (
                    <article
                        key={card.type}
                        className={`recipe-stat-card ${card.type}`}
                    >
                        <div className="recipe-stat-icon">
                            <Icon size={24} />
                        </div>

                        <div className="recipe-stat-content">
                            <h3>{card.title}</h3>
                            <strong>{card.value}</strong>
                            <p>{card.description}</p>
                        </div>
                    </article>
                );

            })}

        </section>
    );
}

export default RecipeStats;
