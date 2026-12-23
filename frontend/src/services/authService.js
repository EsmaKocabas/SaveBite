
const SESSION_KEY = "savebite-auth-session";

export const DEMO_ACCOUNT = {
    id: "demo-user",
    fullName: "Elif Yılmaz",
    email: "demo@savebite.com"
};

const DEMO_PASSWORD = "SaveBite123!";

// Mevcut oturumu yükle

export function getStoredUser() {

    try {

        const storedSession =
            localStorage.getItem(SESSION_KEY) ||
            sessionStorage.getItem(SESSION_KEY);

        if (!storedSession) {
            return null;
        }

        const user = JSON.parse(storedSession);

        if (
            typeof user?.id !== "string" ||
            typeof user?.fullName !== "string" ||
            typeof user?.email !== "string"
        ) {
            return null;
        }

        return user;

    } catch {

        return null;

    }

}

// Oturumu kaydet

export function saveUserSession(user, remember = false) {

    clearUserSession();

    const storage = remember
        ? localStorage
        : sessionStorage;

    storage.setItem(
        SESSION_KEY,
        JSON.stringify({
            id: user.id,
            fullName: user.fullName,
            email: user.email
        })
    );

}

// Oturumu temizle

export function clearUserSession() {

    localStorage.removeItem(SESSION_KEY);

    sessionStorage.removeItem(SESSION_KEY);

}

// Demo giriş işlemi

export async function loginUser({ email, password }) {

    const normalizedEmail = email.trim().toLowerCase();

    if (
        normalizedEmail !== DEMO_ACCOUNT.email ||
        password !== DEMO_PASSWORD
    ) {

        throw new Error(
            "E-posta adresi veya şifre hatalı. Demo hesabını kullanabilirsiniz."
        );

    }

    return { ...DEMO_ACCOUNT };

}

// Demo kayıt işlemi

export async function registerUser({ fullName, email }) {

    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedEmail === DEMO_ACCOUNT.email) {

        throw new Error(
            "Bu e-posta adresi demo hesabına aittir."
        );

    }

    return {

        id: crypto.randomUUID(),

        fullName: fullName.trim().replace(/\s+/g, " "),

        email: normalizedEmail

    };

}

// Backend bağlantısı yapılana kadar
// gerçek şifre sıfırlama işlemi uygulanmaz.

export async function requestPasswordReset() {

    return {

        sent: false,

        message:
            "Şifre sıfırlama özelliği backend bağlantısı tamamlandığında aktif olacaktır. Şu anda e-posta gönderilmedi."

    };

}
