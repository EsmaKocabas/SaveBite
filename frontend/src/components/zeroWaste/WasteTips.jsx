
import {
    CalendarClock,
    ShoppingBasket,
    Refrigerator,
    ChefHat,
    ListChecks,
    Snowflake
} from "lucide-react";

const tips = [

    {
        id: 1,
        title: "İlk giren, ilk çıkar",
        description:
            "Son tüketim tarihi yakın olan ürünleri önce değerlendir.",
        icon: CalendarClock
    },

    {
        id: 2,
        title: "İhtiyacın kadar satın al",
        description:
            "Alışveriş öncesinde kilerindeki ürünleri kontrol et.",
        icon: ShoppingBasket
    },

    {
        id: 3,
        title: "Doğru saklama yöntemleri",
        description:
            "Gıdaları uygun sıcaklıkta ve saklama koşullarında muhafaza et.",
        icon: Refrigerator
    },

    {
        id: 4,
        title: "Malzemelerini değerlendir",
        description:
            "Kilerindeki güvenle tüketilebilecek malzemelerle yeni tarifler hazırla.",
        icon: ChefHat
    },

    {
        id: 5,
        title: "Öğünlerini planla",
        description:
            "Haftalık yemek planı hazırlayarak gereksiz alışverişi azalt.",
        icon: ListChecks
    },

    {
        id: 6,
        title: "Dondurucunu kullan",
        description:
            "Uygun gıdaları bozulmadan önce güvenli şekilde dondur.",
        icon: Snowflake
    }

];

function WasteTips() {

    return (

        <section className="zw-panel">

            <div className="zw-panel-header">

                <div>

                    <h2>Sıfır Atık İpuçları</h2>

                    <p>
                        Küçük alışkanlıklarla
                        büyük farklar oluştur.
                    </p>

                </div>

            </div>

            <div className="zw-tips-grid">

                {tips.map((tip) => {

                    const Icon = tip.icon;

                    return (

                        <article
                            className="zw-tip-card"
                            key={tip.id}
                        >

                            <div className="zw-tip-icon">
                                <Icon size={24} />
                            </div>

                            <div>

                                <h3>{tip.title}</h3>

                                <p>{tip.description}</p>

                            </div>

                        </article>

                    );

                })}

            </div>

        </section>

    );

}

export default WasteTips;
