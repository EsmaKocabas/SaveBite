import { useNavigate } from "react-router-dom";
import { ArrowRight, Clock, ChefHat, Leaf, CircleCheck, CircleAlert } from "lucide-react";

import { useRecipes } from "../../context/RecipeContext";
import RecipeLoadNotice from "../recipes/RecipeLoadNotice";

function RecipeCards() {
    const navigate = useNavigate();
    const { recipes: allRecipes, isLoading, error, productsReady } = useRecipes();

    const recipes = allRecipes
        .filter((recipe) => recipe.matchKnown && recipe.availableIngredients.length > 0)
        .sort((a, b) =>
            Number(b.preventsWaste) - Number(a.preventsWaste) ||
            (b.priorityScore ?? 0) - (a.priorityScore ?? 0) ||
            b.matchPercentage - a.matchPercentage ||
            (a.duration ?? Infinity) - (b.duration ?? Infinity) ||
            a.name.localeCompare(b.name, "tr")
        )
        .slice(0, 3);

    return (
        <section className="dashboard-recipe-section">
            <div className="dashboard-recipe-section-header">
                <div>
                    <h2>Bugün Ne Pişirsem?</h2>
                    <p>Kilerindeki malzemelerle eşleşen tarif önerileri.</p>
                </div>
                <button type="button" className="dashboard-recipe-view-all" onClick={() => navigate("/recipes")}>
                    Tüm tarifleri keşfet <ArrowRight size={20} />
                </button>
            </div>

            <RecipeLoadNotice />

            {!isLoading && !error && productsReady && (
                recipes.length ? (
                    <div className="dashboard-recipe-grid">
                        {recipes.map((recipe) => (
                            <article className="dashboard-recipe-card" key={recipe.id}>
                                <div className="dashboard-recipe-image-wrapper">
                                    <div className="dashboard-recipe-placeholder" aria-hidden="true"><ChefHat size={55} strokeWidth={1.5} /></div>
                                    <span className="dashboard-recipe-match">%{recipe.matchPercentage} uyum</span>
                                </div>
                                <div className="dashboard-recipe-content">
                                    <h3>{recipe.name}</h3>
                                    <div className="dashboard-recipe-meta">
                                        <span><Clock size={17} />{recipe.duration != null ? `${recipe.duration} dk` : "Süre belirtilmemiş"}</span>
                                    </div>
                                    <div className="dashboard-recipe-ingredients">
                                        <span>Listelenen malzeme uyumu</span>
                                        <strong>{recipe.availableIngredients.length}/{recipe.ingredients.length}</strong>
                                    </div>
                                    <div className="dashboard-recipe-progress" role="progressbar" aria-label="Listelenen malzeme uyumu"
                                        aria-valuemin={0} aria-valuemax={100} aria-valuenow={recipe.matchPercentage}>
                                        <div className="dashboard-recipe-progress-fill" style={{ width: `${recipe.matchPercentage}%` }} />
                                    </div>
                                    {recipe.preventsWaste ? (
                                        <div className="dashboard-recipe-priority"><Leaf size={16} /><span>{recipe.priorityIngredients.map((item) => item.name).join(", ")} — SKT yaklaşan eşleşmeler</span></div>
                                    ) : recipe.canCook ? (
                                        <div className="dashboard-recipe-priority"><CircleCheck size={16} /><span>Listelenen malzemeler eşleşiyor.</span></div>
                                    ) : (
                                        <div className="dashboard-recipe-missing"><CircleAlert size={16} /><span>{recipe.missingIngredients.length} listelenen malzeme eşleşmedi</span></div>
                                    )}
                                    <button type="button" className="dashboard-recipe-detail-button" onClick={() => navigate(`/recipes?recipe=${encodeURIComponent(recipe.id)}`)}>
                                        Tarifi Gör <ArrowRight size={18} />
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="recipe-data-state">Henüz kilerindeki ürünlerle eşleşen tarif bulunamadı. Tüm tarifleri keşfedebilirsin.</div>
                )
            )}
        </section>
    );
}

export default RecipeCards;
