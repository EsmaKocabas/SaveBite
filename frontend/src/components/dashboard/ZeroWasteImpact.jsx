
import {
    Leaf,
    ArrowRight,
    PackageCheck,
    ChefHat,
    Sparkles
} from "lucide-react";

import { Link } from "react-router-dom";

import { useProducts } from "../../context/ProductContext";

import { calculateWasteStats } from "../../utils/wasteUtils";

import { mockRecipes } from "../../data/mockRecipes";

import { enrichRecipes } from "../../utils/recipeUtils";

function ZeroWasteImpact() {

    // Kilerdeki ürünleri ve işlem geçmişini al

    const {
        products,
        wasteHistory
    } = useProducts();

    // Sıfır atık istatistiklerini hesapla

    const wasteStats = calculateWasteStats(
        products,
        wasteHistory
    );

    // Değerlendirilmeyi bekleyen ürün sayısı

    const priorityCount = wasteStats.atRisk;

    // İsraf önleyici tarif sayısı

    const recommendedRecipeCount = enrichRecipes(
        mockRecipes,
        products
    ).filter(

        (recipe) => recipe.preventsWaste

    ).length;

    return (

        <section className="zero-waste-impact">

            <div className="impact-content">

                <div className="impact-badge">

                    <Leaf size={16} />

                    SIFIR ATIK

                </div>

                <h2>

                    Gıda Kurtarma Potansiyelin

                </h2>

                <p>

                    Son tüketim tarihi yaklaşan ürünlerini
                    lezzetli tariflere dönüştür.
                    Küçük seçimlerle büyük farklar yarat.

                </p>

                <Link

                    to="/zero-waste"

                    className="impact-button"

                >

                    <Sparkles size={19} />

                    Kurtarma Önerilerini Keşfet

                    <ArrowRight size={19} />

                </Link>

            </div>

            <div className="impact-stats">

                <div className="impact-stat-card">

                    <div className="impact-stat-icon">

                        <PackageCheck size={25} />

                    </div>

                    <div>

                        <span>

                            Öncelikli Ürünler

                        </span>

                        <strong>

                            {priorityCount}

                        </strong>

                        <p>

                            Değerlendirilmeyi bekliyor

                        </p>

                    </div>

                </div>

                <div className="impact-stat-card">

                    <div className="impact-stat-icon">

                        <ChefHat size={25} />

                    </div>

                    <div>

                        <span>

                            Önerilen Tarifler

                        </span>

                        <strong>

                            {recommendedRecipeCount}

                        </strong>

                        <p>

                            İsrafı azaltmaya yardımcı

                        </p>

                    </div>

                </div>

            </div>

            <Leaf

                className="impact-decorative-leaf"

                size={280}

                strokeWidth={0.6}

                aria-hidden="true"

            />

        </section>

    );

}

export default ZeroWasteImpact;
