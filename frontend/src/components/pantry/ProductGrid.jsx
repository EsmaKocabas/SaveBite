
import { PackageSearch } from "lucide-react";

import ProductCard from "./ProductCard";

function ProductGrid({
    products,
    onEdit,
    onDelete,
    onResetFilters
}) {
    return (
        <section className="pantry-products-section">

            <div className="pantry-products-header">
                <h2>Ürünlerim</h2>

                <span>
                    {products.length} ürün gösteriliyor
                </span>
            </div>

            {products.length === 0 ? (

                <div className="pantry-empty-state">

                    <div className="pantry-empty-icon">
                        <PackageSearch size={42} />
                    </div>

                    <h3>Ürün bulunamadı</h3>

                    <p>
                        Arama kriterlerine uygun ürün bulunamadı.
                        Filtrelerini değiştirmeyi deneyebilirsin.
                    </p>

                    <button
                        type="button"
                        onClick={onResetFilters}
                    >
                        Filtreleri Temizle
                    </button>

                </div>

            ) : (

                <div className="pantry-products-grid">

                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onEdit={onEdit}
                            onDelete={onDelete}
                        />
                    ))}

                </div>

            )}

        </section>
    );
}

export default ProductGrid;
