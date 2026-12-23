import axios from "axios";

const TOKEN_KEY = "savebite-auth-token";

export function getAccessToken() {
    return (
        localStorage.getItem(TOKEN_KEY) ||
        sessionStorage.getItem(TOKEN_KEY)
    );
}

export function clearUserSession() {
    localStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
}

export function saveUserSession(token, remember = false) {
    clearUserSession();

    const storage = remember
        ? localStorage
        : sessionStorage;

    storage.setItem(TOKEN_KEY, token);
}

const api = axios.create({
    baseURL:
        import.meta.env.VITE_API_URL ||
        "http://localhost:5000/api",

    timeout: 15000,

    headers: {
        "Content-Type": "application/json"
    }
});

api.interceptors.request.use((config) => {
    const token = getAccessToken();

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,

    (error) => {
        const status = error.response?.status;

        const message = error.response?.data?.message ||
            (
                error.response
                    ? "İşlem gerçekleştirilemedi."
                    : "Sunucuya bağlanılamadı. Lütfen tekrar deneyiniz."
            );

        const apiError = new Error(message);

        apiError.status = status;

        return Promise.reject(apiError);
    }
);

export default api;