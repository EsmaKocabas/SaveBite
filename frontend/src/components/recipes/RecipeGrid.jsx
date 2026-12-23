
import { SearchX } from "lucide-react";
import RecipeCard from "./RecipeCard";

function RecipeGrid({ recipes, onView, onReset }) {

    return (
        <section className="recipe-results">

            <div className="recipe-results-header">

                <h2>Sana Özel Tarif Önerileri</h2>

                <span>
                    {recipes.length} tarif gösteriliyor
                </span>

            </div>

            {recipes.length > 0 ? (

                <div className="recipe-grid">

                    {recipes.map((recipe) => (
                        <RecipeCard
                            key={recipe.id}
                            recipe={recipe}
                            onView={onView}
                        />
                    ))}

                </div>

            ) : (

                <div className="recipe-empty">

                    <SearchX size={45} />

                    <h3>Tarif bulunamadı</h3>

                    <p>
                        Arama veya filtreleme kriterlerini
                        değiştirmeyi dene.
                    </p>

                    <button
                        type="button"
                        className="recipe-view-button"
                        onClick={onReset}
                    >
                        Filtreleri Temizle
                    </button>

                </div>

            )}

        </section>
    );
}

export default RecipeGrid;
