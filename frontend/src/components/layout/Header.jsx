
import {
    CalendarDays,
    Plus
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import {
    useProductModal
} from "../../context/ProductModalContext";

import { useAuth } from "../../context/AuthContext";

import { getUserInitials } from "../../utils/authUtils";

function Header({ title }) {

    const { user } = useAuth();

    const userName = user?.fullName || "Kullanıcı";

    const initials = getUserInitials(userName);

    const currentDate = new Intl.DateTimeFormat(
        "tr-TR",
        {
            day: "numeric",
            month: "long",
            year: "numeric",
            weekday: "long"
        }
    ).format(new Date());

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

                <div
                    className="user-avatar"
                    title={userName}
                    aria-label={userName}
                >

                    {initials}

                </div>

            </div>

        </header>

    );

}

export default Header;
