import RadarProductCard from "./RadarProductCard";
import {
    CalendarX,
    AlertTriangle,
    Clock,
    Leaf,
    Package,
    SearchX
} from "lucide-react";

import { useProducts } from "../../context/ProductContext";
import { getProductStatus } from "../../utils/productUtils";

function RadarProductList({
    filters,
    onView,
    onEdit,
    onDelete
}) {

    const { products } = useProducts();

    // Arama ve durum filtreleme

    const filteredProducts = products.filter((product) => {

        const status = getProductStatus(
            product.expiryDate
        );

        const matchesSearch = product.name
            .toLocaleLowerCase("tr-TR")
            .includes(
                filters.search
                    .trim()
                    .toLocaleLowerCase("tr-TR")
            );

        const matchesStatus =
            filters.status === "all" ||
            status.type === filters.status;

        return matchesSearch && matchesStatus;

    });

    // Ürünleri gruplandırma

    const groupedProducts = {
        expired: [],
        urgent: [],
        warning: [],
        fresh: []
    };

    filteredProducts.forEach((product) => {

        const status = getProductStatus(
            product.expiryDate
        );

        groupedProducts[status.type]?.push(product);

    });

    // Ürünleri sıralama

    Object.values(groupedProducts).forEach((group) => {

        group.sort((a, b) => {

            switch (filters.sort) {

                case "expiry-desc":
                    return (
                        new Date(b.expiryDate) -
                        new Date(a.expiryDate)
                    );

                case "name-asc":
                    return a.name.localeCompare(
                        b.name,
                        "tr"
                    );

                case "name-desc":
                    return b.name.localeCompare(
                        a.name,
                        "tr"
                    );

                case "expiry-asc":
                default:
                    return (
                        new Date(a.expiryDate) -
                        new Date(b.expiryDate)
                    );

            }

        });

    });

    // Grup bilgileri

    const radarGroups = [
        {
            id: "expired",
            title: "Süresi Geçmiş",
            description: "Son tüketim tarihi geçmiş ürünler",
            icon: CalendarX,
            emptyMessage: "Süresi geçmiş ürün bulunmuyor."
        },
        {
            id: "urgent",
            title: "Acil Tüketilmeli",
            description: "0–2 gün içerisinde süresi dolacak ürünler",
            icon: AlertTriangle,
            emptyMessage: "Acil tüketilmesi gereken ürün bulunmuyor."
        },
        {
            id: "warning",
            title: "SKT Yaklaşıyor",
            description: "3–7 gün içerisinde süresi dolacak ürünler",
            icon: Clock,
            emptyMessage: "Son tüketim tarihi yaklaşan ürün bulunmuyor."
        },
        {
            id: "fresh",
            title: "Taze Ürünler",
            description: "Son tüketim tarihine 8 gün ve üzeri kalan ürünler",
            icon: Leaf,
            emptyMessage: "Taze ürün bulunmuyor."
        }
    ];

    // Görüntülenecek grupları belirleme

    const visibleGroups = radarGroups.filter((group) => {

        const matchesStatus =
            filters.status === "all" ||
            group.id === filters.status;

        const matchesSearch =
            filters.search.trim() === "" ||
            groupedProducts[group.id].length > 0;

        return matchesStatus && matchesSearch;

    });

    return (
        <div className="radar-product-list">

            <div className="radar-result-count">

                <strong>{filteredProducts.length}</strong>
                {" "}ürün gösteriliyor

            </div>

            {filteredProducts.length === 0 ? (

                <div className="radar-no-results">

                    <SearchX size={40} />

                    <h3>Ürün bulunamadı</h3>

                    <p>
                        Arama veya filtreleme kriterlerini
                        değiştirmeyi dene.
                    </p>

                </div>

            ) : (

                visibleGroups.map((group) => {

                    const Icon = group.icon;

                    const groupProducts =
                        groupedProducts[group.id];

                    return (
                        <section
                            key={group.id}
                            className={`radar-group ${group.id}`}
                        >

                            <div className="radar-group-header">

                                <div className="radar-group-icon">
                                    <Icon size={24} />
                                </div>

                                <div className="radar-group-info">

                                    <h2>{group.title}</h2>

                                    <p>{group.description}</p>

                                </div>

                                <span className="radar-group-count">
                                    {groupProducts.length} ürün
                                </span>

                            </div>

                            {groupProducts.length > 0 ? (

                                <div className="radar-group-products">

                                    {groupProducts.map((product) => (

                                        <RadarProductCard
                                            key={product.id}
                                            product={product}
                                            onView={onView}
                                            onEdit={onEdit}
                                            onDelete={onDelete}
                                        />

                                    ))}

                                </div>

                            ) : (

                                <div className="radar-group-empty">

                                    <Package size={30} />

                                    <p>{group.emptyMessage}</p>

                                </div>

                            )}

                        </section>
                    );
                })

            )}

        </div>
    );
}

export default RadarProductList;
