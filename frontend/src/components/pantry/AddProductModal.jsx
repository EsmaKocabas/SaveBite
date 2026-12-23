
import { useEffect, useState } from "react";
import {
    X,
    Plus,
    PackagePlus,
    Info
} from "lucide-react";

const initialForm = {
    name: "",
    category: "",
    quantity: "",
    unit: "g",
    expiryDate: "",
    notes: ""
};

const categories = [
    "Sebze",
    "Meyve",
    "Süt Ürünleri",
    "Et ve Balık",
    "Bakliyat",
    "Tahıl",
    "İçecek",
    "Diğer"
];

const units = [
    "g",
    "kg",
    "ml",
    "L",
    "adet",
    "paket"
];

function AddProductModal({ onClose, onSave }) {

    const [form, setForm] = useState(initialForm);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        const previousOverflow =
            document.body.style.overflow;

        document.body.style.overflow = "hidden";

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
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
    }, [onClose]);

    const handleChange = (event) => {

        const { name, value } = event.target;

        setForm((previousForm) => ({
            ...previousForm,
            [name]: value
        }));

        setErrors((previousErrors) => ({
            ...previousErrors,
            [name]: ""
        }));
    };

    const validateForm = () => {

        const newErrors = {};

        if (!form.name.trim()) {
            newErrors.name =
                "Ürün adı zorunludur.";
        }

        if (!categories.includes(form.category)) {
            newErrors.category =
                "Lütfen kategori seçiniz.";
        }

        if (
            !form.quantity ||
            !Number.isFinite(Number(form.quantity)) ||
            Number(form.quantity) <= 0
        ) {
            newErrors.quantity =
                "Geçerli bir miktar giriniz.";
        }

        if (!units.includes(form.unit)) {
            newErrors.unit =
                "Lütfen birim seçiniz.";
        }

        if (!form.expiryDate) {
            newErrors.expiryDate =
                "Son tüketim tarihi zorunludur.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (event) => {

        event.preventDefault();

        if (!validateForm()) {
            return;
        }

        onSave({
            name: form.name.trim(),
            category: form.category,
            quantity: Number(form.quantity),
            unit: form.unit,
            expiryDate: form.expiryDate,
            notes: form.notes.trim()
        });
    };

    return (
        <div
            className="product-modal-overlay"
            onClick={onClose}
        >

            <div
                className="product-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="add-product-title"
                onClick={(event) =>
                    event.stopPropagation()
                }
            >

                {/* Modal başlığı */}

                <div className="product-modal-header">

                    <div className="product-modal-icon">
                        <PackagePlus size={26} />
                    </div>

                    <div className="product-modal-heading">
                        <h2 id="add-product-title">
                            Yeni Ürün Ekle
                        </h2>

                        <p>
                            Kilerine yeni bir ürün ekle.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="product-modal-close"
                        onClick={onClose}
                        aria-label="Pencereyi kapat"
                    >
                        <X size={23} />
                    </button>

                </div>

                {/* Ürün formu */}

                <form
                    className="product-modal-form"
                    onSubmit={handleSubmit}
                    noValidate
                >

                    <div className="product-form-group">

                        <label htmlFor="product-name">
                            Ürün Adı <span>*</span>
                        </label>

                        <input
                            id="product-name"
                            type="text"
                            name="name"
                            placeholder="Örn. Domates"
                            value={form.name}
                            onChange={handleChange}
                            className={errors.name ? "invalid" : ""}
                            maxLength={100}
                            autoFocus
                            required
                        />

                        {errors.name && (
                            <small className="product-form-error">
                                {errors.name}
                            </small>
                        )}

                    </div>

                    <div className="product-form-group">

                        <label htmlFor="product-category">
                            Kategori <span>*</span>
                        </label>

                        <select
                            id="product-category"
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                            className={errors.category ? "invalid" : ""}
                            required
                        >
                            <option value="">
                                Kategori seçiniz
                            </option>

                            {categories.map((category) => (
                                <option
                                    key={category}
                                    value={category}
                                >
                                    {category}
                                </option>
                            ))}
                        </select>

                        {errors.category && (
                            <small className="product-form-error">
                                {errors.category}
                            </small>
                        )}

                    </div>

                    {/* Miktar ve birim */}

                    <div className="product-form-row">

                        <div className="product-form-group">

                            <label htmlFor="product-quantity">
                                Miktar <span>*</span>
                            </label>

                            <input
                                id="product-quantity"
                                type="number"
                                name="quantity"
                                placeholder="Örn. 500"
                                min="0.01"
                                step="any"
                                value={form.quantity}
                                onChange={handleChange}
                                className={errors.quantity ? "invalid" : ""}
                                required
                            />

                            {errors.quantity && (
                                <small className="product-form-error">
                                    {errors.quantity}
                                </small>
                            )}

                        </div>

                        <div className="product-form-group">

                            <label htmlFor="product-unit">
                                Birim <span>*</span>
                            </label>

                            <select
                                id="product-unit"
                                name="unit"
                                value={form.unit}
                                onChange={handleChange}
                                required
                            >
                                {units.map((unit) => (
                                    <option
                                        key={unit}
                                        value={unit}
                                    >
                                        {unit}
                                    </option>
                                ))}
                            </select>

                            {errors.unit && (
                                <small className="product-form-error">
                                    {errors.unit}
                                </small>
                            )}

                        </div>

                    </div>

                    {/* Son tüketim tarihi */}

                    <div className="product-form-group">

                        <label htmlFor="product-expiry">
                            Son Tüketim Tarihi <span>*</span>
                        </label>

                        <input
                            id="product-expiry"
                            type="date"
                            name="expiryDate"
                            value={form.expiryDate}
                            onChange={handleChange}
                            className={errors.expiryDate ? "invalid" : ""}
                            required
                        />

                        {errors.expiryDate && (
                            <small className="product-form-error">
                                {errors.expiryDate}
                            </small>
                        )}

                    </div>

                    {/* Notlar */}

                    <div className="product-form-group">

                        <label htmlFor="product-notes">
                            Notlar
                            <small> (İsteğe bağlı)</small>
                        </label>

                        <textarea
                            id="product-notes"
                            name="notes"
                            rows={3}
                            placeholder="Ürün hakkında ek bilgiler..."
                            value={form.notes}
                            onChange={handleChange}
                            maxLength={500}
                        />

                    </div>

                    <div className="product-form-info">

                        <Info size={19} />

                        <p>
                            Ürünün durum etiketi son tüketim
                            tarihine göre otomatik
                            belirlenecektir.
                        </p>

                    </div>

                    {/* Modal butonları */}

                    <div className="product-modal-footer">

                        <button
                            type="button"
                            className="product-modal-cancel"
                            onClick={onClose}
                        >
                            Vazgeç
                        </button>

                        <button
                            type="submit"
                            className="product-modal-submit"
                        >
                            <Plus size={19} />
                            Ürünü Ekle
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default AddProductModal;
