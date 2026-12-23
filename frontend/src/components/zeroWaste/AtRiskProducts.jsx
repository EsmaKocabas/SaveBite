
import {
    Package,
    Check,
    Trash2,
    ChefHat,
    ArrowRight,
    CircleCheck
} from "lucide-react";

import { Link } from "react-router-dom";

import { getProductStatus } from "../../utils/productUtils";

import {
    getWasteRemainingText
} from "../../utils/wasteUtils";

function AtRiskProducts({ products, onAction }) {

    return (

        <section className="zw-panel">

            <div className="zw-panel-header">

                <div>

                    <h2>
                        Değerlendirilmeyi Bekleyen Ürünler
                    </h2>

                    <p>
                        Son tüketim tarihi yaklaşan veya
                        geçmiş ürünlerini kontrol et.
                    </p>

                </div>

                <Link
                    to="/expiry-radar"
                    className="zw-text-link"
                >
                    SKT Radarı
                    <ArrowRight size={18} />
                </Link>

            </div>

            {products.length === 0 ? (

                <div className="zw-empty">

                    <CircleCheck size={45} />

                    <h3>Riskli ürün bulunmuyor</h3>

                    <p>
                        Kilerindeki ürünlerin tarihlerini
                        düzenli olarak takip etmeye devam et.
                    </p>

                </div>

            ) : (

                <div className="zw-risk-list">

                    {products.map((product) => {

                        const status = getProductStatus(
                            product.expiryDate
                        );

                        return (

                            <article
                                key={product.id}
                                className="zw-risk-product"
                            >

                                <div className="zw-product-image">

                                    {product.image ? (

                                        <img
                                            src={product.image}
                                            alt={product.name}
                                        />

                                    ) : (

                                        <Package size={27} />

                                    )}

                                </div>

                                <div className="zw-product-info">

                                    <h3>{product.name}</h3>

                                    <p>
                                        {product.quantity}
                                        {" "}
                                        {product.unit}
                                        {" · "}
                                        {product.category}
                                    </p>

                                    <span
                                        className={
                                            `zw-expiry-label ${status.type}`
                                        }
                                    >

                                        {getWasteRemainingText(
                                            product.expiryDate
                                        )}

                                    </span>

                                </div>

                                <div className="zw-product-actions">

                                    {status.type !== "expired" && (

                                        <button
                                            type="button"
                                            className="zw-button zw-consume-button"
                                            onClick={() =>
                                                onAction(
                                                    product,
                                                    "consumed"
                                                )
                                            }
                                        >
                                            <Check size={17} />
                                            Tükettim
                                        </button>

                                    )}

                                    <button
                                        type="button"
                                        className="zw-button zw-waste-button"
                                        onClick={() =>
                                            onAction(
                                                product,
                                                "wasted"
                                            )
                                        }
                                    >
                                        <Trash2 size={17} />
                                        İsraf Edildi
                                    </button>

                                </div>

                            </article>

                        );

                    })}

                </div>

            )}

            <div className="zw-risk-footer">

                <Link
                    to="/recipes?type=zero-waste"
                    className="zw-button zw-primary-button"
                >
                    <ChefHat size={19} />
                    İsraf Önleyici Tarifleri Keşfet
                    <ArrowRight size={18} />
                </Link>

            </div>

        </section>

    );

}

export default AtRiskProducts;
