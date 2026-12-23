
import {
    createContext,
    useContext,
    useState
} from "react";

import {
    getStoredUser,
    saveUserSession,
    clearUserSession,
    loginUser,
    registerUser,
    requestPasswordReset
} from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [user, setUser] = useState(getStoredUser);

    const [isLoading, setIsLoading] = useState(false);

    const isAuthenticated = Boolean(user);

    // Giriş yap

    const login = async (credentials, remember = false) => {

        setIsLoading(true);

        try {

            const authenticatedUser = await loginUser(
                credentials
            );

            saveUserSession(
                authenticatedUser,
                remember
            );

            setUser(authenticatedUser);

            return authenticatedUser;

        } finally {

            setIsLoading(false);

        }

    };

    // Demo kayıt işlemi

    const register = async (values) => {

        setIsLoading(true);

        try {

            const newUser = await registerUser(values);

            saveUserSession(newUser, false);

            setUser(newUser);

            return newUser;

        } finally {

            setIsLoading(false);

        }

    };

    // Çıkış yap

    const logout = () => {

        clearUserSession();

        setUser(null);

    };

    // Şifre sıfırlama isteği

    const forgotPassword = async (email) => {

        setIsLoading(true);

        try {

            return await requestPasswordReset(email);

        } finally {

            setIsLoading(false);

        }

    };

    return (

        <AuthContext.Provider
            value={{
                user,
                isAuthenticated,
                isLoading,
                login,
                register,
                logout,
                forgotPassword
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
