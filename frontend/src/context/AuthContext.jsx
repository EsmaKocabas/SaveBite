import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import {
    loginUser,
    registerUser,
    getCurrentUser,
    getAccessToken,
    saveUserSession,
    clearUserSession
} from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);

    const [isLoading, setIsLoading] = useState(false);

    const [isInitializing, setIsInitializing] = useState(true);

    const isAuthenticated = Boolean(user);

    // Sayfa yenilendiğinde oturumu doğrula

    useEffect(() => {
        let active = true;

        const initializeAuth = async () => {
            try {
                const token = getAccessToken();

                if (!token) return;

                const currentUser = await getCurrentUser();

                if (active) {
                    setUser(currentUser);
                }

            } catch (error) {

                if (active) {
                    if ([401, 403, 404].includes(error.status)) {
                        clearUserSession();
                    }

                    setUser(null);
                }

            } finally {

                if (active) {
                    setIsInitializing(false);
                }
            }
        };

        initializeAuth();

        return () => {
            active = false;
        };

    }, []);

    // Gerçek giriş işlemi

    const login = async (values, remember = false) => {

        setIsLoading(true);

        try {
            const result = await loginUser(values);

            saveUserSession(result.token, remember);

            setUser(result.user);

            return result.user;

        } finally {
            setIsLoading(false);
        }
    };

    // Gerçek kayıt işlemi

    const register = async (values) => {

        setIsLoading(true);

        try {
            const result = await registerUser(values);

            saveUserSession(result.token, false);

            setUser(result.user);

            return result.user;

        } finally {
            setIsLoading(false);
        }
    };

    // Çıkış işlemi

    const logout = () => {

        clearUserSession();

        setUser(null);
    };


    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated,
                isLoading,
                isInitializing,
                login,
                register,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth, AuthProvider içerisinde kullanılmalıdır."
        );
    }

    return context;
}
