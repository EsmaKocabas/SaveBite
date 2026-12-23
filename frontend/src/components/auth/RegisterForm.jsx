
import { useState } from "react";

import {
    User,
    Mail,
    ArrowRight,
    CircleAlert,
    Info,
    LoaderCircle
} from "lucide-react";

import {
    Link,
    useNavigate
} from "react-router-dom";

import PasswordInput from "./PasswordInput";

import PasswordStrength from "./PasswordStrength";

import { useAuth } from "../../context/AuthContext";

import {
    validateRegister
} from "../../utils/authUtils";

function RegisterForm() {

    const navigate = useNavigate();

    const { register, isLoading } = useAuth();

    const [values, setValues] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [errors, setErrors] = useState({});

    const [formError, setFormError] = useState("");

    const handleChange = (event) => {

        const { name, value } = event.target;

        setValues((previous) => ({
            ...previous,
            [name]: value
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: "",
            ...(name === "password"
                ? { confirmPassword: "" }
                : {})
        }));

        setFormError("");

    };

    const handleSubmit = async (event) => {

        event.preventDefault();

        if (isLoading) return;

        setFormError("");

        const validationErrors = validateRegister(values);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        try {

            await register({
                fullName: values.fullName,
                email: values.email
            });

            navigate("/", {
                replace: true
            });

        } catch (error) {

            setFormError(error.message);

        }

    };

    return (

        <>

            <form
                className="auth-form"
                onSubmit={handleSubmit}
                noValidate
            >

                <div className="auth-alert auth-alert-info">

                    <Info size={20} />

                    <span>
                        Demo kayıt işlemi kalıcı bir kullanıcı
                        hesabı oluşturmaz. Gerçek kayıt sistemi
                        backend aşamasında aktif olacaktır.
                    </span>

                </div>

                {formError && (

                    <div
                        className="auth-alert auth-alert-error"
                        role="alert"
                    >

                        <CircleAlert size={20} />

                        <span>{formError}</span>

                    </div>

                )}

                <div className="auth-field">

                    <label htmlFor="fullName">
                        Ad Soyad
                    </label>

                    <div
                        className={`auth-input-wrapper ${errors.fullName ? "has-error" : ""
                            }`}
                    >

                        <User size={19} />

                        <input
                            id="fullName"
                            name="fullName"
                            type="text"
                            placeholder="Adınız ve soyadınız"
                            value={values.fullName}
                            onChange={handleChange}
                            autoComplete="name"
                            aria-invalid={Boolean(errors.fullName)}
                        />

                    </div>

                    {errors.fullName && (

                        <span className="auth-field-error">
                            {errors.fullName}
                        </span>

                    )}

                </div>

                <div className="auth-field">

                    <label htmlFor="email">
                        E-posta
                    </label>

                    <div
                        className={`auth-input-wrapper ${errors.email ? "has-error" : ""
                            }`}
                    >

                        <Mail size={19} />

                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="ornek@savebite.com"
                            value={values.email}
                            onChange={handleChange}
                            autoComplete="email"
                            aria-invalid={Boolean(errors.email)}
                        />

                    </div>

                    {errors.email && (

                        <span className="auth-field-error">
                            {errors.email}
                        </span>

                    )}

                </div>

                <PasswordInput
                    id="password"
                    label="Şifre"
                    placeholder="Güçlü bir şifre oluştur"
                    value={values.password}
                    onChange={handleChange}
                    error={errors.password}
                    autoComplete="new-password"
                />

                <PasswordStrength
                    password={values.password}
                />

                <PasswordInput
                    id="confirmPassword"
                    label="Şifre Tekrar"
                    placeholder="Şifrenizi tekrar giriniz"
                    value={values.confirmPassword}
                    onChange={handleChange}
                    error={errors.confirmPassword}
                    autoComplete="new-password"
                />

                <button
                    type="submit"
                    className="auth-submit-button"
                    disabled={isLoading}
                >

                    {isLoading ? (

                        <>
                            <LoaderCircle
                                size={20}
                                className="auth-spinner"
                            />
                            Oturum oluşturuluyor...
                        </>

                    ) : (

                        <>
                            Kayıt Ol
                            <ArrowRight size={20} />
                        </>

                    )}

                </button>

            </form>

            <div className="auth-switch">

                Zaten hesabın var mı?

                <Link
                    to="/login"
                    className="auth-link"
                >
                    Giriş Yap
                </Link>

            </div>

        </>

    );

}

export default RegisterForm;
