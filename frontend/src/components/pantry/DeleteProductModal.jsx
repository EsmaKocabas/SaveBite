import { useEffect } from "react";

import {
    X,
    Trash2,
    AlertTriangle,
    Package
} from "lucide-react";

import { getProductStatus } from "../../utils/productUtils";
import { useAsyncAction } from "../../hooks/useAsyncAction";

function DeleteProductModal({
    product,
    onClose,
    onConfirm
}) {

    const {
        isSubmitting,
        actionError,
        execute
    } = useAsyncAction();

    const status = getProductStatus(
        product.expiryDate
    );

    const handleClose = () => {

        if (!isSubmitting) {
            onClose();
        }

    };

    useEffect(() => {

        const previousOverflow =
            document.body.style.overflow;

        document.body.style.overflow = "hidden";

        const handleKeyDown = (event) => {

            if (
                event.key === "Escape" &&
                !isSubmitting
            ) {
                onClose();
            }

        };

        window.addEventListener(
            "keydown",
            handleKeyDown
        );

        return () => {

            document.body.style.overflow =
                previousOverflow;

            window.removeEventListener(
                "keydown",
                handleKeyDown
            );

        };

    }, [onClose, isSubmitting]);

    return (
        <div
            className="product-modal-overlay"
            onClick={handleClose}
        >

            <div
                className="product-modal delete-product-modal"
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="delete-product-title"
                aria-describedby="delete-product-description"
                aria-busy={isSubmitting}
                onClick={(event) =>
                    event.stopPropagation()
                }
            >

                {/* Modal başlığı */}

                <div className="product-modal-header">

                    <div className="delete-product-icon">
                        <Trash2 size={26} />
                    </div>

                    <div className="product-modal-heading">

                        <h2 id="delete-product-title">
                            Ürünü Sil
                        </h2>

                        <p>
                            Bu işlem geri alınamaz.
                        </p>

                    </div>

                    <button
                        type="button"
                        className="product-modal-close"
                        onClick={handleClose}
                        disabled={isSubmitting}
                        aria-label="Pencereyi kapat"
                    >
                        <X size={23} />
                    </button>

                </div>

                {/* Modal içeriği */}

                <div className="delete-product-content">

                    <p
                        id="delete-product-description"
                        className="delete-product-description"
                    >
                        Aşağıdaki ürünü kilerinden silmek
                        istediğine emin misin?
                    </p>

                    {/* Silinecek ürün önizlemesi */}

                    <div className="edit-product-preview">

                        {product.image ? (

                            <img
                                src={product.image}
                                alt={product.name}
                            />

                        ) : (

                            <div className="edit-product-placeholder">
                                <Package size={28} />
                            </div>

                        )}

                        <div className="edit-product-preview-content">

                            <h3>{product.name}</h3>

                            <p>
                                {product.category} ·{" "}
                                {product.quantity}{" "}
                                {product.unit}
                            </p>

                            <span
                                className={`edit-product-status ${status.type}`}
                            >
                                {status.label}
                            </span>

                        </div>

                    </div>

                    {/* Uyarı alanı */}

                    <div className="delete-product-warning">

                        <AlertTriangle size={21} />

                        <p>
                            Ürün kilerinden kaldırılacaktır.
                            Bu işlem geri alınamaz.
                        </p>

                    </div>

                    {/* API hata mesajı */}

                    {actionError && (

                        <div
                            className="product-api-error"
                            role="alert"
                        >
                            {actionError}
                        </div>

                    )}

                    {/* Modal butonları */}

                    <div className="product-modal-footer">

                        <button
                            type="button"
                            className="product-modal-cancel"
                            onClick={handleClose}
                            disabled={isSubmitting}
                            autoFocus
                        >
                            Vazgeç
                        </button>

                        <button
                            type="button"
                            className="delete-product-confirm"
                            disabled={isSubmitting}
                            onClick={() =>
                                execute(() =>
                                    onConfirm(product.id)
                                )
                            }
                        >

                            <Trash2 size={19} />

                            {isSubmitting
                                ? "Siliniyor..."
                                : "Ürünü Sil"}

                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default DeleteProductModal;