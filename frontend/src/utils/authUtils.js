
export function isValidEmail(email) {

    return /^[a-zA-Z0-9._%+-]+@savebite\.com$/i.test(
        email.trim()
    );

}



export function getPasswordStrength(password) {

    const rules = {
        minLength: password.length >= 8,
        uppercase: /[A-ZÇĞİÖŞÜ]/.test(password),
        number: /[0-9]/.test(password),
        special: /[\p{P}\p{S}]/u.test(password)
    };

    const score = Object.values(rules)
        .filter(Boolean).length;

    const isValid = score === 4;

    return {
        rules,
        score,
        isValid,
        percentage: score * 25,

        label: !password
            ? ""
            : isValid
                ? "Güçlü"
                : score >= 2
                    ? "Orta"
                    : "Zayıf",

        type: !password
            ? "empty"
            : isValid
                ? "strong"
                : score >= 2
                    ? "medium"
                    : "weak"
    };
}

export function validateLogin(values) {

    const errors = {};

    if (!values.email.trim()) {
        errors.email = "E-posta adresinizi giriniz.";
    } else if (!isValidEmail(values.email)) {
        errors.email = "Geçerli bir e-posta adresi giriniz.";
    }

    if (!values.password) {
        errors.password = "Şifrenizi giriniz.";
    }

    return errors;

}

export function validateRegister(values) {

    const errors = {};

    if (values.fullName.trim().split(/\s+/).length < 2) {
        errors.fullName = "Adınızı ve soyadınızı giriniz.";
    }

    if (!values.email.trim()) {
        errors.email = "E-posta adresinizi giriniz.";
    } else if (!isValidEmail(values.email)) {
        errors.email = "Geçerli bir e-posta adresi giriniz.";
    }

    const strength = getPasswordStrength(values.password);

    if (!strength.isValid) {
        errors.password =
            "Şifre en az 8 karakter, bir büyük harf, bir rakam ve bir özel karakter içermelidir.";
    }

    if (!values.confirmPassword) {
        errors.confirmPassword = "Şifrenizi tekrar giriniz.";
    } else if (values.password !== values.confirmPassword) {
        errors.confirmPassword = "Şifreler eşleşmiyor.";
    }

    return errors;

}

export function getUserInitials(fullName) {

    return (fullName || "Kullanıcı")
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((name) => name[0])
        .join("")
        .toLocaleUpperCase("tr-TR");

}
