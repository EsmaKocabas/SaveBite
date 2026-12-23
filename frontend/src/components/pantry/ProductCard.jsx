
import {
    CalendarDays,
    Clock,
    Pencil,
    Trash2,
    Package
} from "lucide-react";

import {
    getProductStatus,
    getRemainingDaysText,
    formatDate
} from "../../utils/productUtils";

function ProductCard({
    product,
    onEdit,
    onDelete
}) {
    const status = getProductStatus(product.expiryDate);

    return (
        <article className="pantry-product-card">

            <div className="pantry-product-image-wrapper">

                {product.image ? (
                    <img
                        src={product.image}
                        alt={product.name}
                        className="pantry-product-image"
                    />
                ) : (
                    <div className="pantry-product-placeholder">
                        <Package size={48} />
                    </div>
                )}

                <span
                    className={`pantry-product-status ${status.type}`}
                >
                    {status.label}
                </span>

            </div>

            <div className="pantry-product-content">

                <span className="pantry-product-category">
                    {product.category}
                </span>

                <h3>{product.name}</h3>

                <p className="pantry-product-quantity">
                    {product.quantity} {product.unit}
                </p>

                <div className="pantry-product-divider" />

                <div className="pantry-product-expiry">

                    <CalendarDays size={19} />

                    <div>
                        <span>Son Tüketim Tarihi</span>

                        <strong>
                            {formatDate(product.expiryDate)}
                        </strong>
                    </div>

                </div>

                <div
                    className={`pantry-product-remaining ${status.type}`}
                >
                    <Clock size={17} />

                    {getRemainingDaysText(product.expiryDate)}
                </div>

                <div className="pantry-product-actions">

                    <button
                        type="button"
                        className="pantry-product-edit"
                        onClick={() => onEdit(product)}
                    >
                        <Pencil size={17} />
                        Düzenle
                    </button>

                    <button
                        type="button"
                        className="pantry-product-delete"
                        onClick={() => onDelete(product)}
                        aria-label={`${product.name} ürününü sil`}
                        title="Ürünü sil"
                    >
                        <Trash2 size={19} />
                    </button>

                </div>

            </div>

        </article>
    );
}

export default ProductCard;
