
import { CalendarDays, Plus } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import { useProductModal } from "../../context/ProductModalContext";

function Header({
    title,
    userName = 'Elif Yılmaz',
}) {
    const currentDate = new Intl.DateTimeFormat('tr-TR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        weekday: 'long'
    }).format(new Date());

    const initials = userName
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((name) => name[0])
        .join('')
        .toLocaleUpperCase('tr-TR');


    const navigate = useNavigate();

    const { openAddModal } = useProductModal();

    const handleAddProduct = () => {
        navigate("/pantry");
        openAddModal();
    };
    return (
        <header className="main-header">

            <div className="header-information">
                <h1>{title}</h1>

                <div className="header-date">
                    <CalendarDays size={17} />
                    <span>{currentDate}</span>
                </div>
            </div>

            <div className="header-actions">

                <button
                    type="button"
                    className="btn btn-primary add-product-button"
                    onClick={handleAddProduct}
                >
                    <Plus size={21} />
                    <span>Ürün Ekle</span>
                </button>

                <div className="user-avatar" title={userName}>
                    {initials}
                </div>

            </div>

        </header>
    );
}

export default Header;
