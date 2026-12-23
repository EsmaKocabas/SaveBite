
import {
    Outlet,
    useLocation,
    useNavigate
} from "react-router-dom";

import Sidebar from "./Sidebar";

import Header from "./Header";

import { useAuth } from "../../context/AuthContext";

import {
    useProductModal
} from "../../context/ProductModalContext";

import "../../styles/layout.css";

const pageTitles = {

    "/pantry": "Kilerim",

    "/expiry-radar": "SKT Radarı",

    "/recipes": "Yemek Tarifleri",

    "/zero-waste": "Sıfır Atık"

};

function Layout() {

    const location = useLocation();

    const navigate = useNavigate();

    const { user, logout } = useAuth();

    const { closeAddModal } = useProductModal();

    const firstName = user?.fullName
        ?.trim()
        .split(/\s+/)[0] || "Kullanıcı";

    const title = location.pathname === "/"

        ? `Merhaba, ${firstName}!`

        : pageTitles[location.pathname] || "SaveBite";

    const handleLogout = () => {

        closeAddModal();

        logout();

        navigate("/login", {
            replace: true
        });

    };

    return (

        <div className="app-layout">

            <Sidebar onLogout={handleLogout} />

            <div className="main-layout">

                <Header title={title} />

                <main className="main-content">

                    <Outlet />

                </main>

            </div>

        </div>

    );

}

export default Layout;
