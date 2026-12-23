import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    ArrowRight,
    ChevronRight,
    X,
    Package,
    CheckCircle
} from "lucide-react";

import { useProducts } from "../../context/ProductContext";
import { getProductStatus } from "../../utils/productUtils";

import DeleteProductModal from "../pantry/DeleteProductModal";

import "../../styles/pantry.css";

// Son tüketim tarihini biçimlendirme

function formatExpiryDate(expiryDate) {

    return new Date(
        expiryDate + "T00:00:00"
    ).toLocaleDateString("tr-TR", {
        day: "numeric",
        month: "short"
    });

}

// Kalan gün sayısını hesaplama

function getRemainingDays(expiryDate) {

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const expiry = new Date(
        expiryDate + "T00:00:00"
    );

    return Math.round(
        (expiry - today) / (1000 * 60 * 60 * 24)
    );

}

// Kalan gün metni

function getRemainingText(expiryDate) {

    const days = getRemainingDays(expiryDate);

    if (days === 0) {
        return "Bugün son gün";
    }

    if (days < 0) {
        return "Süresi geçmiş";
    }

    return `${days} gün kaldı`;

}

function PriorityProducts() {

    const navigate = useNavigate();

    const {
        products,
        isLoading,
        error,
        refreshProducts,
        deleteProduct
    } = useProducts();

    const [selectedProduct, setSelectedProduct] =
        useState(null);

    const [deletingProduct, setDeletingProduct] =
        useState(null);

    // Öncelikli ürünleri belirleme

    const priorityProducts = products
        .filter((product) => {

            const status = getProductStatus(
                product.expiryDate
            );

            return (
                status.type === "urgent" ||
                status.type === "warning"
            );

        })
        .sort((a, b) =>
            new Date(a.expiryDate) -
            new Date(b.expiryDate)
        )
        .slice(0, 3);

    // Silme penceresini açma

    const handleRemoveProduct = () => {

        setDeletingProduct(selectedProduct);

        setSelectedProduct(null);

    };

    // Silme işlemini onaylama

    const handleConfirmDelete = async (productId) => {

        await deleteProduct(productId);

        setDeletingProduct(null);

    };

    return (
        <section className="priority-card">

            <div className="priority-header">

                <div>

                    <h2>Öncelikli Tüketilecekler</h2>

                    <p>
                        Tarihi yaklaşan ürünleri önce değerlendir.
                    </p>

                </div>

                <button
                    type="button"
                    className="priority-view-all"
                    onClick={() => navigate("/expiry-radar")}
                >
                    Tümünü gör
                    <ArrowRight size={20} />
                </button>

            </div>

            <div className="priority-list">

                {/* Ürün yüklenme durumu */}

                {isLoading && (

                    <div
                        className="product-api-state"
                        role="status"
                    >
                        Ürünler yükleniyor...
                    </div>

                )}

                {/* API hata durumu */}

                {!isLoading && error && (

                    <div
                        className="product-api-error"
                        role="alert"
                    >

                        <p>{error}</p>

                        <button
                            type="button"
                            className="product-modal-submit"
                            onClick={refreshProducts}
                        >
                            Tekrar Dene
                        </button>

                    </div>

                )}

                {/* Öncelikli ürün listesi */}

                {!isLoading && !error && priorityProducts.map((product) => {

                    const status = getProductStatus(
                        product.expiryDate
                    );

                    return (

                        <button
                            type="button"
                            className="priority-product"
                            key={product.id}
                            onClick={() =>
                                setSelectedProduct(product)
                            }
                        >

                            {product.image ? (

                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="priority-product-image"
                                />

                            ) : (

                                <div className="priority-product-placeholder">
                                    <Package size={28} />
                                </div>

                            )}

                            <div className="priority-product-info">

                                <h3>{product.name}</h3>

                                <p>
                                    {product.category} ·{" "}
                                    {product.quantity}{" "}
                                    {product.unit}
                                </p>

                            </div>

                            <div className="priority-product-date">

                                <strong>
                                    {formatExpiryDate(
                                        product.expiryDate
                                    )}
                                </strong>

                                <span>
                                    {getRemainingText(
                                        product.expiryDate
                                    )}
                                </span>

                            </div>

                            <span
                                className={`priority-status ${status.type}`}
                            >

                                {status.type === "urgent"
                                    ? "Acil"
                                    : "Yaklaşıyor"}

                            </span>

                            <ChevronRight
                                size={20}
                                className="priority-chevron"
                            />

                        </button>

                    );

                })}

                {/* Öncelikli ürün bulunmadığında */}

                {!isLoading &&
                    !error &&
                    priorityProducts.length === 0 && (

                        <div className="priority-empty">

                            <CheckCircle size={36} />

                            <h3>
                                Öncelikli ürün bulunmuyor
                            </h3>

                            <p>
                                Şu anda son tüketim tarihi
                                yaklaşan ürünün bulunmuyor.
                            </p>

                        </div>

                    )}

            </div>

            {/* Ürün detay penceresi */}

            {selectedProduct && (

                <div
                    className="priority-modal-overlay"
                    onClick={() =>
                        setSelectedProduct(null)
                    }
                >

                    <div
                        className="priority-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="product-modal-title"
                        onClick={(event) =>
                            event.stopPropagation()
                        }
                    >

                        <div className="priority-modal-header">

                            <h2 id="product-modal-title">
                                {selectedProduct.name}
                            </h2>

                            <button
                                type="button"
                                className="priority-close-button"
                                aria-label="Kapat"
                                onClick={() =>
                                    setSelectedProduct(null)
                                }
                            >
                                <X size={24} />
                            </button>

                        </div>

                        <div className="priority-modal-product">

                            {selectedProduct.image ? (

                                <img
                                    src={selectedProduct.image}
                                    alt={selectedProduct.name}
                                />

                            ) : (

                                <div className="priority-product-placeholder">
                                    <Package size={32} />
                                </div>

                            )}

                            <div>

                                <p>
                                    {selectedProduct.category}
                                    {" · "}
                                    {selectedProduct.quantity}{" "}
                                    {selectedProduct.unit}
                                </p>

                                <span>
                                    Son tüketim tarihi:{" "}
                                    {formatExpiryDate(
                                        selectedProduct.expiryDate
                                    )}
                                </span>

                            </div>

                        </div>

                        <div className="priority-modal-warning">

                            {getRemainingText(
                                selectedProduct.expiryDate
                            )}.

                            {" "}Saklama koşullarını ve bozulma
                            belirtilerini kontrol et.

                        </div>

                        <button
                            type="button"
                            className="priority-remove-button"
                            onClick={handleRemoveProduct}
                        >
                            Kilerden kaldır
                        </button>

                    </div>

                </div>

            )}

            {/* Ürün silme ve onay penceresi */}

            {deletingProduct && (

                <DeleteProductModal
                    product={deletingProduct}
                    onClose={() =>
                        setDeletingProduct(null)
                    }
                    onConfirm={handleConfirmDelete}
                />

            )}

        </section>
    );
}

export default PriorityProducts;