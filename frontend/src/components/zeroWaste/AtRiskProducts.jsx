import { Package, ChefHat, ArrowRight, CircleCheck } from "lucide-react";
import { Link } from "react-router-dom";

function AtRiskProducts({ products }) {
    return (
        <section className="zw-panel">
            <div className="zw-panel-header">
                <div>
                    <h2>Son Tüketim Tarihi Takibi</h2>
                    <p>Son tüketim tarihi yaklaşan ve geçmiş ürünlerin.</p>
                </div>
                <Link to="/expiry-radar" className="zw-text-link">
                    SKT Radarı <ArrowRight size={18} />
                </Link>
            </div>

            {products.length === 0 ? (
                <div className="zw-empty">
                    <CircleCheck size={45} />
                    <h3>Tarihi yaklaşan veya geçmiş ürün yok</h3>
                    <p>Kilerindeki ürünlerin tarihlerini düzenli takip et.</p>
                </div>
            ) : (
                <div className="zw-risk-list">
                    {products.map((product) => (
                        <article key={product.id} className="zw-risk-product">
                            <div className="zw-product-image">
                                {product.image ? (
                                    <img src={product.image} alt={product.name} />
                                ) : <Package size={27} />}
                            </div>
                            <div className="zw-product-info">
                                <h3>{product.name}</h3>
                                <p>{product.quantity} {product.unit} · {product.category}</p>
                                <span className={`zw-expiry-label ${product.risk.type}`}>
                                    {product.risk.label}
                                </span>
                            </div>
                            {product.risk.type === "expired" && (
                                <span className="zw-excluded-label">Tarif önerilerine dahil edilmez</span>
                            )}
                        </article>
                    ))}
                </div>
            )}

            {products.some((product) => ["urgent", "warning"].includes(product.risk.type)) && (
                <div className="zw-risk-footer">
                    <Link to="/recipes?type=zero-waste" className="zw-button zw-primary-button">
                        <ChefHat size={19} /> SKT Öncelikli Tarifleri Keşfet <ArrowRight size={18} />
                    </Link>
                </div>
            )}
        </section>
    );
}

export default AtRiskProducts;