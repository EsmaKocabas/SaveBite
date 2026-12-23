import { SearchX, ChevronLeft, ChevronRight } from "lucide-react";
import RecipeCard from "./RecipeCard";

function RecipeGrid({ recipes, total, page, totalPages, onPageChange, onView, onReset }) {
    return (
        <section className="recipe-results">
            <div className="recipe-results-header">
                <h2>Tarif Önerileri</h2>
                <span>{total} tarif bulundu</span>
            </div>

            {recipes.length > 0 ? (
                <div className="recipe-grid">
                    {recipes.map((recipe) => (
                        <RecipeCard key={recipe.id} recipe={recipe} onView={onView} />
                    ))}
                </div>
            ) : (
                <div className="recipe-empty">
                    <SearchX size={45} />
                    <h3>Tarif bulunamadı</h3>
                    <p>Arama veya filtreleme kriterlerini değiştirmeyi dene.</p>
                    <button type="button" className="recipe-view-button" onClick={onReset}>
                        Filtreleri Temizle
                    </button>
                </div>
            )}

            {totalPages > 1 && (
                <nav className="recipe-pagination" aria-label="Tarif sayfaları">
                    <button type="button" className="recipe-secondary-button"
                        disabled={page === 1} onClick={() => onPageChange(page - 1)}>
                        <ChevronLeft size={18} /> Önceki
                    </button>
                    <span aria-live="polite">{page} / {totalPages}</span>
                    <button type="button" className="recipe-secondary-button"
                        disabled={page === totalPages} onClick={() => onPageChange(page + 1)}>
                        Sonraki <ChevronRight size={18} />
                    </button>
                </nav>
            )}
        </section>
    );
}

export default RecipeGrid;
