import {
    Leaf,
    ArrowRight,
    PackageCheck,
    ChefHat,
    Sparkles
} from "lucide-react";

import { Link } from "react-router-dom";

import { useProducts } from "../../context/ProductContext";

import { useRecipes } from "../../context/RecipeContext";
import { getRiskOverview } from "../../utils/riskUtils";

function ZeroWasteImpact() {

    const { products, statusById, statusLoading, isLoading: productLoading, error: productError } = useProducts();
    const { stats: productStats } = getRiskOverview(products, statusById);
    const { stats, isLoading, error, productsReady } = useRecipes();

    const priorityCount = productLoading || productError || statusLoading
        ? "—"
        : productStats.urgent + productStats.warning;

    const recommendedRecipeCount = isLoading || error || !productsReady
        ? "—"
        : stats.preventsWaste;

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

                            SKT yaklaşan ürünler

                        </p>

                    </div>

                </div>

                <div className="impact-stat-card">

                    <div className="impact-stat-icon">

                        <ChefHat size={25} />

                    </div>

                    <div>

                        <span>

                            SKT Öncelikli Tarifler

                        </span>

                        <strong>

                            {recommendedRecipeCount}

                        </strong>

                        <p>

                            Listelenen malzeme eşleşmeleri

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
