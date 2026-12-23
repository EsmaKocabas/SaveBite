
import { ChefHat, Clock, Leaf, CircleCheck, CircleAlert, ArrowRight } from "lucide-react";

function RecipeCard({ recipe, onView }) {
    const matchType = recipe.canCook ? "full" :
        recipe.matchPercentage >= 50 ? "partial" : "low";

    return (
        <article className="recipe-card">
            <div className="recipe-card-image-wrapper">
                <div className="recipe-image-placeholder" aria-hidden="true">
                    <ChefHat size={60} />
                </div>
                {recipe.preventsWaste && (
                    <span className="recipe-waste-badge">
                        <Leaf size={14} /> SKT Öncelikli
                    </span>
                )}
            </div>

            <div className="recipe-card-content">
                <h3>{recipe.name}</h3>

                <p className="recipe-card-description">
                    {recipe.ingredients.length
                        ? recipe.ingredients.map((item) => item.name).join(", ")
                        : "Malzeme bilgisi bulunmuyor."}
                </p>

                <div className="recipe-card-meta">
                    <span><Clock size={16} />{recipe.duration != null ? `${recipe.duration} dk` : "Süre belirtilmemiş"}</span>
                </div>

                {recipe.matchKnown ? (
                    <div className={`recipe-match ${matchType}`}>
                        <div className="recipe-match-header">
                            <span>Listelenen malzeme uyumu</span>
                            <strong>%{recipe.matchPercentage}</strong>
                        </div>
                        <div className="recipe-match-track" role="progressbar"
                            aria-label="Listelenen malzeme uyumu" aria-valuemin={0}
                            aria-valuemax={100} aria-valuenow={recipe.matchPercentage}>
                            <div className="recipe-match-fill" style={{ width: `${recipe.matchPercentage}%` }} />
                        </div>
                        <div className="recipe-match-message">
                            {recipe.canCook ? <CircleCheck size={17} /> : <CircleAlert size={17} />}
                            {recipe.availableIngredients.length}/{recipe.ingredients.length} malzeme eşleşiyor
                        </div>
                    </div>
                ) : (
                    <div className="recipe-match low">Malzeme uyumu hesaplanamadı.</div>
                )}

                {recipe.preventsWaste && (
                    <div className="recipe-priority-info">
                        <Leaf size={16} />
                        <span>{recipe.priorityIngredients.map((item) => item.name).join(", ")} — SKT yaklaşan eşleşmeler · Puan: {recipe.priorityScore}</span>
                    </div>
                )}

                <button type="button" className="recipe-view-button" onClick={() => onView(recipe)}>
                    Tarifi Gör <ArrowRight size={18} />
                </button>
            </div>
        </article>
    );
}

export default RecipeCard;