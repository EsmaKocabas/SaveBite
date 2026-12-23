
import { useEffect, useRef } from "react";

import {
    X,
    Package,
    CalendarDays,
    CalendarPlus,
    Layers,
    Clock,
    AlertTriangle,
    CalendarX,
    Leaf,
    FileText
} from "lucide-react";

import { getProductStatus } from "../../utils/productUtils";

// Tarih biçimlendirme

function formatDate(date) {

    if (!date) {
        return "Belirtilmemiş";
    }

    return new Date(
        date + "T00:00:00"
    ).toLocaleDateString("tr-TR", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

}

// Kalan gün hesaplama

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

function getRemainingText(days) {

    if (days < 0) {
        return `${Math.abs(days)} gün önce süresi doldu`;
    }

    if (days === 0) {
        return "Bugün son gün";
    }

    return `${days} gün kaldı`;

}

function RadarProductDetailModal({
    product,
    onClose
}) {

    const dialogRef = useRef(null);

    useEffect(() => {

        const dialog = dialogRef.current;

        dialog.showModal();

        return () => {
            dialog.close();
        };

    }, []);

    const status = getProductStatus(
        product.expiryDate
    );

    const remainingDays = getRemainingDays(
        product.expiryDate
    );

    const statusConfig = {
        expired: {
            label: "Süresi Geçmiş",
            icon: CalendarX,
            message:
                "Son tüketim tarihi geçmiş. Ürünü tüketme ve uygun şekilde bertaraf et."
        },
        urgent: {
            label: "Acil Tüketilmeli",
            icon: AlertTriangle,
            message:
                "Son tüketim tarihi yaklaşıyor. Ürünü zamanında değerlendirmeyi unutma."
        },
        warning: {
            label: "SKT Yaklaşıyor",
            icon: Clock,
            message:
                "Ürünün son tüketim tarihi yaklaşıyor. Tüketim planına dahil edebilirsin."
        },
        fresh: {
            label: "Taze",
            icon: Leaf,
            message:
                "Son tüketim tarihine 8 gün veya daha fazla var. Uygun saklama koşullarını koru."
        }
    };

    const currentStatus = statusConfig[status.type];

    const StatusIcon = currentStatus.icon;

    const productDetails = [
        {
            id: "category",
            label: "Kategori",
            value: product.category,
            icon: Layers
        },
        {
            id: "quantity",
            label: "Miktar",
            value: `${product.quantity} ${product.unit}`,
            icon: Package
        },
        {
            id: "expiryDate",
            label: "Son Tüketim Tarihi",
            value: formatDate(product.expiryDate),
            icon: CalendarDays
        },
        {
            id: "addedDate",
            label: "Eklenme Tarihi",
            value: formatDate(product.addedDate),
            icon: CalendarPlus
        }
    ];

    return (
        <dialog
            ref={dialogRef}
            className={`radar-detail-modal ${status.type}`}
            aria-labelledby="radar-detail-title"
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >

            <div className="radar-detail-inner">

                {/* Modal başlığı */}

                <div className="radar-detail-header">

                    <h2 id="radar-detail-title">
                        Ürün Detayları
                    </h2>

                    <button
                        type="button"
                        className="radar-detail-close"
                        aria-label="Kapat"
                        onClick={onClose}
                        autoFocus
                    >
                        <X size={24} />
                    </button>

                </div>

                {/* Ürün görseli ve temel bilgiler */}

                <div className="radar-detail-product">

                    {product.image ? (

                        <img
                            src={product.image}
                            alt={product.name}
                            className="radar-detail-image"
                        />

                    ) : (

                        <div className="radar-detail-placeholder">
                            <Package size={42} />
                        </div>

                    )}

                    <div className="radar-detail-product-info">

                        <h3>{product.name}</h3>

                        <p>
                            {product.category}
                            {" · "}
                            {product.quantity}{" "}
                            {product.unit}
                        </p>

                        <span className="radar-detail-status">

                            <StatusIcon size={15} />

                            {currentStatus.label}

                        </span>

                    </div>

                </div>

                {/* Ürün detay bilgileri */}

                <div className="radar-detail-grid">

                    {productDetails.map((detail) => {

                        const Icon = detail.icon;

                        return (
                            <div
                                className="radar-detail-info-card"
                                key={detail.id}
                            >

                                <Icon size={20} />

                                <span>{detail.label}</span>

                                <strong>{detail.value}</strong>

                            </div>
                        );

                    })}

                </div>

                {/* SKT durum bilgisi */}

                <div className="radar-detail-warning">

                    <div className="radar-detail-warning-title">

                        <StatusIcon size={20} />

                        <strong>
                            {getRemainingText(remainingDays)}
                        </strong>

                    </div>

                    <p>{currentStatus.message}</p>

                </div>

                {/* Ürün notları */}

                <div className="radar-detail-notes">

                    <div className="radar-detail-notes-title">

                        <FileText size={19} />

                        <h4>Ürün Notları</h4>

                    </div>

                    <p>
                        {product.notes?.trim() ||
                            "Bu ürün için not eklenmemiş."}
                    </p>

                </div>

                {/* Alt buton */}

                <div className="radar-detail-footer">

                    <button
                        type="button"
                        className="radar-detail-footer-button"
                        onClick={onClose}
                    >
                        Kapat
                    </button>

                </div>

            </div>

        </dialog>
    );
}

export default RadarProductDetailModal;
