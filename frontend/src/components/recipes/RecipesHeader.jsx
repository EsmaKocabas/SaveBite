
import { ChefHat, Leaf } from "lucide-react";

function RecipesHeader() {

    return (
        <section className="recipes-header">

            <p className="recipes-description">
                Kilerindeki malzemelerle lezzetli
                tarifler keşfet, gıda israfını azalt.
            </p>

            <div className="recipes-banner">

                <div className="recipes-banner-content">

                    <span className="recipes-banner-label">
                        <Leaf size={16} />
                        Sürdürülebilir Mutfak
                    </span>

                    <h2>
                        Elindekileri lezzete dönüştür!
                    </h2>

                    <p>
                        Kilerindeki malzemelere uygun
                        tarifleri keşfet ve son tüketim
                        tarihi yaklaşan ürünlerini
                        zamanında değerlendir.
                    </p>

                </div>

                <div className="recipes-banner-icon">
                    <ChefHat size={76} strokeWidth={1.3} />
                </div>

            </div>

        </section>
    );
}

export default RecipesHeader;
