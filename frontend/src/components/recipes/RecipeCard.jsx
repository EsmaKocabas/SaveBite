
import {
    ChefHat,
    Clock,
    Users,
    Gauge,
    Leaf,
    CircleCheck,
    CircleAlert,
    ArrowRight
} from "lucide-react";

function RecipeCard({ recipe, onView }) {

    const matchType = recipe.canCook
        ? "full"
        : recipe.matchPercentage >= 50
            ? "partial"
            : "low";

    return (
        <article className="recipe-card">

            <div className="recipe-card-image-wrapper">

                {recipe.image ? (
                    <img
                        src={recipe.image}
                        alt={recipe.name}
                        className="recipe-card-image"
                        loading="lazy"
                    />
                ) : (
                    <div className="recipe-image-placeholder">
                        <ChefHat size={60} />
                    </div>
                )}

                <span className="recipe-category-badge">
                    {recipe.category}
                </span>

                {recipe.preventsWaste && (
                    <span className="recipe-waste-badge">
                        <Leaf size={14} />
                        İsraf Önleyici
                    </span>
                )}

            </div>

            <div className="recipe-card-content">

                <h3>{recipe.name}</h3>

                <p className="recipe-card-description">
                    {recipe.description}
                </p>

                <div className="recipe-card-meta">

                    <span>
                        <Clock size={16} />
                        {recipe.duration} dk
                    </span>

                    <span>
                        <Users size={16} />
                        {recipe.servings} kişilik
                    </span>

                    <span>
                        <Gauge size={16} />
                        {recipe.difficulty}
                    </span>

                </div>

                <div className={`recipe-match ${matchType}`}>

                    <div className="recipe-match-header">
                        <span>Malzeme Uyumu</span>
                        <strong>
                            %{recipe.matchPercentage}
                        </strong>
                    </div>

                    <div
                        className="recipe-match-track"
                        role="progressbar"
                        aria-label="Malzeme uyumu"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={recipe.matchPercentage}
                    >
                        <div
                            className="recipe-match-fill"
                            style={{
                                width:
                                    `${recipe.matchPercentage}%`
                            }}
                        />
                    </div>

                    <div className="recipe-match-message">

                        {recipe.canCook ? (
                            <>
                                <CircleCheck size={17} />
                                Ana malzemeler kilerinde!
                            </>
                        ) : (
                            <>
                                <CircleAlert size={17} />
                                {recipe.missingIngredients.length}
                                {" eksik malzeme"}
                            </>
                        )}

                    </div>

                </div>

                {recipe.preventsWaste && (
                    <div className="recipe-priority-info">
                        <Leaf size={16} />

                        <span>
                            {recipe.priorityIngredients
                                .map((item) => item.name)
                                .join(", ")}
                            {" değerlendirilebilir."}
                        </span>
                    </div>
                )}

                <button
                    type="button"
                    className="recipe-view-button"
                    onClick={() => onView(recipe)}
                >
                    Tarifi Gör
                    <ArrowRight size={18} />
                </button>

            </div>

        </article>
    );
}

export default RecipeCard;
