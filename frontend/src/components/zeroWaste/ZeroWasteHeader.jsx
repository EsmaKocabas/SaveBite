import { Leaf, Sprout } from "lucide-react";

function ZeroWasteHeader() {

    return (

        <section className="zw-header">

            <p className="zw-description">
                Gıda israfını azalt, kaynaklarını koru
                ve sürdürülebilir bir geleceğe katkıda bulun.
            </p>

            <div className="zw-banner">

                <div className="zw-banner-content">

                    <span className="zw-banner-label">
                        <Leaf size={16} />
                        Sürdürülebilir Gelecek
                    </span>

                    <h2>
                        Küçük adımlar, büyük etkiler!
                    </h2>

                    <p>
                        Son tüketim tarihi yaklaşan ürünleri
                        takip et ve kilerindeki malzemelere
                        uygun tarifleri keşfet.
                    </p>

                </div>

                <div className="zw-banner-icon">
                    <Sprout size={85} strokeWidth={1.3} />
                </div>

            </div>

        </section>

    );

}

export default ZeroWasteHeader;