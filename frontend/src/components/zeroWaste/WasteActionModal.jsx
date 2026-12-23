
import {
    useEffect,
    useRef,
    useState
} from "react";

import {
    X,
    Package,
    Leaf,
    Trash2
} from "lucide-react";

function WasteActionModal({
    product,
    outcome,
    onClose,
    onConfirm
}) {

    const dialogRef = useRef(null);

    const [reason, setReason] = useState("");

    const isConsumed = outcome === "consumed";

    useEffect(() => {

        const dialog = dialogRef.current;

        dialog.showModal();

        return () => {
            dialog.close();
        };

    }, []);

    const handleSubmit = (event) => {

        event.preventDefault();

        onConfirm(
            product.id,
            outcome,
            isConsumed ? "" : reason
        );

    };

    return (

        <dialog
            ref={dialogRef}
            className="zw-action-modal"
            aria-labelledby="zw-modal-title"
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

            <form
                className="zw-modal-inner"
                onSubmit={handleSubmit}
            >

                <header className="zw-modal-header">

                    <h2 id="zw-modal-title">
                        Ürün Değerlendirme
                    </h2>

                    <button
                        type="button"
                        className="zw-close-button"
                        aria-label="Pencereyi kapat"
                        onClick={onClose}
                    >
                        <X size={23} />
                    </button>

                </header>

                <div className="zw-modal-product">

                    <div className="zw-product-image">

                        {product.image ? (

                            <img
                                src={product.image}
                                alt={product.name}
                            />

                        ) : (

                            <Package size={30} />

                        )}

                    </div>

                    <div>

                        <h3>{product.name}</h3>

                        <p>
                            {product.quantity}
                            {" "}
                            {product.unit}
                        </p>

                    </div>

                </div>

                <p className="zw-modal-description">

                    {isConsumed

                        ? "Bu ürünün tamamını tükettiğini onaylıyor musun?"

                        : "Bu ürünü israf edildi olarak kaydetmek istediğinden emin misin?"

                    }

                </p>

                {!isConsumed && (

                    <div className="zw-form-group">

                        <label htmlFor="waste-reason">
                            İsraf nedeni
                        </label>

                        <select
                            id="waste-reason"
                            value={reason}
                            required
                            onChange={(event) =>
                                setReason(event.target.value)
                            }
                        >

                            <option value="">
                                Neden seçiniz
                            </option>

                            <option value="Son tüketim tarihi geçti">
                                Son tüketim tarihi geçti
                            </option>

                            <option value="Ürün bozuldu">
                                Ürün bozuldu
                            </option>

                            <option value="Fazla satın alındı">
                                Fazla satın alındı
                            </option>

                            <option value="Yanlış saklama koşulları">
                                Yanlış saklama koşulları
                            </option>

                            <option value="Diğer">
                                Diğer
                            </option>

                        </select>

                    </div>

                )}

                <div
                    className={
                        `zw-modal-notice ${isConsumed ? "consumed" : "wasted"
                        }`
                    }
                >

                    {isConsumed
                        ? <Leaf size={22} />
                        : <Trash2 size={22} />
                    }

                    <span>
                        Ürün kilerinden kaldırılacak
                        ve işlem geçmişine kaydedilecek.
                    </span>

                </div>

                <footer className="zw-modal-footer">

                    <button
                        type="button"
                        className="zw-button zw-secondary-button"
                        onClick={onClose}
                    >
                        Vazgeç
                    </button>

                    <button
                        type="submit"
                        className={
                            `zw-button ${isConsumed
                                ? "zw-primary-button"
                                : "zw-danger-button"
                            }`
                        }
                    >

                        {isConsumed

                            ? "Tüketimi Onayla"

                            : "İsraf Olarak Kaydet"

                        }

                    </button>

                </footer>

            </form>

        </dialog>

    );

}

export default WasteActionModal;
