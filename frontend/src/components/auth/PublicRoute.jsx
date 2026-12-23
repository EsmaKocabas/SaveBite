import {
    Navigate,
    Outlet
} from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

function PublicRoute() {

    const {
        isAuthenticated,
        isInitializing
    } = useAuth();

    if (isInitializing) {
        return (
            <div role="status">
                Oturum kontrol ediliyor...
            </div>
        );
    }

    if (isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}

export default PublicRoute;