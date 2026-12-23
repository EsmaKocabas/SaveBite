import api from "./api";

export {
    getAccessToken,
    saveUserSession,
    clearUserSession
} from "./api";

function normalizeUser(user) {
    return {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        createdAt: user.created_at
    };
}

export async function loginUser(values) {
    const response = await api.post("/auth/login", {
        email: values.email.trim().toLowerCase(),
        password: values.password
    });

    const { user, token } = response.data;

    return {
        user: normalizeUser(user),
        token
    };
}

export async function registerUser(values) {
    const response = await api.post("/auth/register", {
        full_name: values.fullName.trim(),
        email: values.email.trim().toLowerCase(),
        password: values.password
    });

    const { user, token } = response.data;

    return {
        user: normalizeUser(user),
        token
    };
}

export async function getCurrentUser() {
    const response = await api.get("/auth/me");

    return normalizeUser(response.data.user);
}

