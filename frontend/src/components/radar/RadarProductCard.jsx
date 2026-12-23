
import {
    Package,
    CalendarDays,
    Clock,
    AlertTriangle,
    CalendarX,
    Leaf,
    Eye,
    Pencil,
    Trash2
} from "lucide-react";

import { getProductStatus } from "../../utils/productUtils";

// Tarihi Türkçe biçimlendirme

function formatExpiryDate(expiryDate) {

    return new Date(
        expiryDate + "T00:00:00"
    ).toLocaleDateString("tr-TR", {
        day: "numeric",
        month: "long",
        year: "numeric"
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

// Kalan gün metnini oluşturma

function getRemainingText(days) {

    if (days < 0) {
        return `${Math.abs(days)} gün önce süresi doldu`;
    }

    if (days === 0) {
        return "Bugün son gün";
    }

    return `${days} gün kaldı`;

}

function RadarProductCard({
    product,
    onView,
    onEdit,
    onDelete
}) {

    const status = getProductStatus(
        product.expiryDate
    );

    const remainingDays = getRemainingDays(
        product.expiryDate
    );

    const statusConfig = {
        expired: {
            label: "Süresi Geçmiş",
            icon: CalendarX
        },
        urgent: {
            label: "Acil",
            icon: AlertTriangle
        },
        warning: {
            label: "SKT Yaklaşıyor",
            icon: Clock
        },
        fresh: {
            label: "Taze",
            icon: Leaf
        }
    };

    const currentStatus = statusConfig[status.type];

    const StatusIcon = currentStatus.icon;

    return (
        <article
            className={`radar-product-card ${status.type}`}
        >

            {/* Ürün görseli */}

            <div className="radar-card-image-wrapper">

                {product.image ? (

                    <img
                        src={product.image}
                        alt={product.name}
                        className="radar-card-image"
                    />

                ) : (

                    <div className="radar-card-placeholder">

                        <Package size={48} />

                    </div>

                )}

                {/* Durum etiketi */}

                <span className="radar-card-status">

                    <StatusIcon size={14} />

                    {currentStatus.label}

                </span>

            </div>

            {/* Ürün bilgileri */}

            <div className="radar-card-content">

                <h3>{product.name}</h3>

                <p className="radar-card-category">

                    {product.category}
                    {" · "}
                    {product.quantity}{" "}
                    {product.unit}

                </p>

                <div className="radar-card-divider" />

                {/* Son tüketim tarihi */}

                <div className="radar-card-expiry">

                    <CalendarDays size={18} />

                    <div>

                        <span>Son Tüketim Tarihi</span>

                        <strong>
                            {formatExpiryDate(
                                product.expiryDate
                            )}
                        </strong>

                    </div>

                </div>

                {/* Kalan gün bilgisi */}

                <div className="radar-card-remaining">

                    <StatusIcon size={18} />

                    <span>
                        {getRemainingText(remainingDays)}
                    </span>

                </div>


                {/* Ürün işlem butonları */}

                <div className="radar-card-actions">

                    <button
                        type="button"
                        className="radar-action-button radar-view-button"
                        onClick={() => onView?.(product)}
                        disabled={!onView}
                    >

                        <Eye size={17} />

                        Detay

                    </button>

                    <button
                        type="button"
                        className="radar-action-button radar-edit-button"
                        aria-label={`${product.name} ürününü düzenle`}
                        title="Ürünü düzenle"
                        onClick={() => onEdit?.(product)}
                        disabled={!onEdit}
                    >

                        <Pencil size={17} />

                    </button>

                    <button
                        type="button"
                        className="radar-action-button radar-delete-button"
                        aria-label={`${product.name} ürününü sil`}
                        title="Kilerden kaldır"
                        onClick={() => onDelete?.(product)}
                        disabled={!onDelete}
                    >

                        <Trash2 size={17} />

                    </button>

                </div>


            </div>

        </article>
    );
}

export default RadarProductCard;
