import { Link, useNavigate } from "react-router-dom";
import { Package, ArrowRight, ChefHat } from "lucide-react";

import ZeroWasteHeader from "../components/zeroWaste/ZeroWasteHeader";
import ZeroWasteStats from "../components/zeroWaste/ZeroWasteStats";
import AtRiskProducts from "../components/zeroWaste/AtRiskProducts";
import WasteTips from "../components/zeroWaste/WasteTips";
import RecipeCard from "../components/recipes/RecipeCard";
import RecipeLoadNotice from "../components/recipes/RecipeLoadNotice";

import { useProducts } from "../context/ProductContext";
import { useRecipes } from "../context/RecipeContext";

import { getRiskOverview } from "../utils/riskUtils";
import { filterRecipes } from "../utils/recipeUtils";

import "../styles/pantry.css";
import "../styles/recipes.css";
import "../styles/zeroWaste.css";

function ZeroWaste() {
    const navigate = useNavigate();
    const {
        products, isLoading, error, refreshProducts,
        statusById, statusLoading, statusError
    } = useProducts();
    const {
        recipes, stats: recipeStats, productsReady,
        isLoading: recipesLoading, error: recipesError
    } = useRecipes();

    const { stats, atRisk } = getRiskOverview(products, statusById);
    const recipeReady = !recipesLoading && !recipesError && productsReady;
    const recommendations = filterRecipes(recipes, {
        search: "", type: "zero-waste", sort: "priority"
    }).slice(0, 3);

    return (
        <div className="zw-page">
            <ZeroWasteHeader />

            {isLoading ? (
                <div className="product-api-state" role="status">Ürünler yükleniyor...</div>
            ) : error ? (
                <div className="product-api-error" role="alert">
                    <p>{error}</p>
                    <button type="button" className="product-modal-submit" onClick={refreshProducts}>Tekrar Dene</button>
                </div>
            ) : (
                <>
                    {statusLoading && <div className="product-api-state" role="status">SKT durumları güncelleniyor...</div>}
                    {statusError && (
                        <div className="recipe-data-state" role="alert">
                            <span>SKT servisi alınamadı. Tarihler kiler verilerine göre gösteriliyor.</span>
                            <button type="button" className="recipe-secondary-button" onClick={refreshProducts}>Tekrar Dene</button>
                        </div>
                    )}

                    <ZeroWasteStats
                        stats={stats}
                        recipeCount={recipeReady ? recipeStats.preventsWaste : "—"}
                    />
                    <AtRiskProducts products={atRisk} />
                </>
            )}

            <section className="zw-panel">
                <div className="zw-panel-header">
                    <div>
                        <h2>SKT Öncelikli Tarif Önerileri</h2>
                        <p>Kilerindeki tarihi yaklaşan ürünlerle eşleşen gerçek tarifler.</p>
                    </div>
                    <Link to="/recipes?type=zero-waste" className="zw-text-link">
                        Tümünü Gör <ArrowRight size={18} />
                    </Link>
                </div>
                <RecipeLoadNotice />
                {recipeReady && (
                    recommendations.length ? (
                        <>
                            <p className="recipe-source-note">
                                Öncelik puanı: acil +50, yaklaşan +20, taze +5; iki acil eşleşmede +30 bonus. Uyum yalnızca listelenen malzeme adlarına dayanır.
                            </p>
                            <div className="recipe-grid zw-recipe-grid">
                                {recommendations.map((recipe) => (
                                    <RecipeCard
                                        key={recipe.id}
                                        recipe={recipe}
                                        onView={(item) => navigate(`/recipes?type=zero-waste&recipe=${encodeURIComponent(item.id)}`)}
                                    />
                                ))}
                            </div>
                        </>
                    ) : (
                        <div className="zw-empty">
                            <ChefHat size={42} />
                            <h3>Şu an SKT öncelikli eşleşme bulunmuyor</h3>
                            <p>Kilerindeki ürünler güncellendikçe öneriler değişir.</p>
                        </div>
                    )
                )}
            </section>

            <WasteTips />

            <div className="zw-bottom-navigation">
                <Link to="/pantry" className="zw-button zw-secondary-button">
                    <Package size={19} /> Kilerime Git <ArrowRight size={18} />
                </Link>
            </div>
        </div>
    );
}

export default ZeroWaste;