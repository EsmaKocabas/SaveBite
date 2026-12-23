import { useNavigate } from "react-router-dom";
import { ArrowRight, Clock, ChefHat, Leaf, CircleCheck, CircleAlert } from "lucide-react";
import { useProducts } from "../../context/ProductContext";
import { mockRecipes } from "../../data/mockRecipes";
import { enrichRecipes } from "../../utils/recipeUtils";

function RecipeCards() {
    const navigate = useNavigate();
    const { products } = useProducts();
    const recipes = enrichRecipes(mockRecipes, products)
        .sort((a, b) => Number(b.preventsWaste) - Number(a.preventsWaste)
            || b.matchPercentage - a.matchPercentage
            || b.priorityIngredients.length - a.priorityIngredients.length
            || a.duration - b.duration)
        .slice(0, 3);

    return (
        <section className="dashboard-recipe-section">
            <div className="dashboard-recipe-section-header">
                <div>
                    <h2>Bugün Ne Pişirsem?</h2>
                    <p>Kilerindeki malzemelerle hazırlayabileceğin tarifler.</p>
                </div>
                <button type="button" className="dashboard-recipe-view-all" onClick={() => navigate("/recipes")}>
                    Tüm tarifleri keşfet <ArrowRight size={20} />
                </button>
            </div>
            <div className="dashboard-recipe-grid">
                {recipes.map((recipe) => (
                    <article className="dashboard-recipe-card" key={recipe.id}>
                        <div className="dashboard-recipe-image-wrapper">
                            {recipe.image ? (
                                <img src={recipe.image} alt={recipe.name} className="dashboard-recipe-image" loading="lazy" />
                            ) : (
                                <div className="dashboard-recipe-placeholder"><ChefHat size={55} strokeWidth={1.5} /></div>
                            )}
                            <span className="dashboard-recipe-match">%{recipe.matchPercentage} uyumlu</span>
                        </div>
                        <div className="dashboard-recipe-content">
                            <h3>{recipe.name}</h3>
                            <div className="dashboard-recipe-meta">
                                <span><Clock size={17} />{recipe.duration} dk</span>
                                <span><ChefHat size={17} />{recipe.difficulty}</span>
                            </div>
                            <div className="dashboard-recipe-ingredients">
                                <span>Malzeme uyumu</span>
                                <strong>{recipe.availableIngredients.length}/{recipe.ingredients.length}</strong>
                            </div>
                            <div className="dashboard-recipe-progress" role="progressbar" aria-label="Malzeme uyumu" aria-valuemin={0} aria-valuemax={100} aria-valuenow={recipe.matchPercentage}>
                                <div className="dashboard-recipe-progress-fill" style={{ width: `${recipe.matchPercentage}%` }} />
                            </div>
                            {recipe.preventsWaste ? (
                                <div className="dashboard-recipe-priority"><Leaf size={16} /><span>{recipe.priorityIngredients.map((item) => item.name).join(", ")} değerlendirilebilir</span></div>
                            ) : recipe.canCook ? (
                                <div className="dashboard-recipe-priority"><CircleCheck size={16} /><span>Ana malzemeler kilerinde!</span></div>
                            ) : (
                                <div className="dashboard-recipe-missing"><CircleAlert size={16} /><span>{recipe.missingIngredients.length} eksik malzeme</span></div>
                            )}
                            <button type="button" className="dashboard-recipe-detail-button" onClick={() => navigate(`/recipes?recipe=${recipe.id}`)}>
                                Tarifi Gör <ArrowRight size={18} />
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default RecipeCards;
