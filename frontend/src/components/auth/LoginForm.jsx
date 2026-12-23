
import { useState } from "react";

import {
    Mail,
    ArrowRight,
    CircleAlert,
    LoaderCircle
} from "lucide-react";

import {
    Link,
    useLocation,
    useNavigate
} from "react-router-dom";

import PasswordInput from "./PasswordInput";

import { useAuth } from "../../context/AuthContext";

import { validateLogin } from "../../utils/authUtils";

function LoginForm() {

    const navigate = useNavigate();

    const location = useLocation();

    const { login, isLoading } = useAuth();

    const [values, setValues] = useState({
        email: "",
        password: ""
    });

    const [remember, setRemember] = useState(false);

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
            [name]: ""
        }));

        setFormError("");

    };

    const handleDemoFill = () => {

        setValues({
            email: "demo@savebite.com",
            password: "SaveBite123!"
        });

        setErrors({});

        setFormError("");

    };

    const handleSubmit = async (event) => {

        event.preventDefault();

        if (isLoading) return;

        setFormError("");

        const validationErrors = validateLogin(values);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        try {

            await login(values, remember);

            const previousLocation = location.state?.from;

            const allowedPaths = [
                "/",
                "/pantry",
                "/expiry-radar",
                "/recipes",
                "/zero-waste"
            ];

            const destination = allowedPaths.includes(
                previousLocation?.pathname
            )
                ? previousLocation.pathname +
                (previousLocation.search || "") +
                (previousLocation.hash || "")
                : "/";

            navigate(destination, {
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
                    value={values.password}
                    onChange={handleChange}
                    error={errors.password}
                />

                <div className="auth-form-options">

                    <label className="auth-checkbox-label">

                        <input
                            type="checkbox"
                            checked={remember}
                            onChange={(event) =>
                                setRemember(event.target.checked)
                            }
                        />

                        <span>Beni hatırla</span>

                    </label>

                    <Link
                        to="/forgot-password"
                        className="auth-link"
                    >
                        Şifremi unuttum
                    </Link>

                </div>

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
                            Giriş yapılıyor...
                        </>

                    ) : (

                        <>
                            Giriş Yap
                            <ArrowRight size={20} />
                        </>

                    )}

                </button>

                <div className="auth-demo-box">

                    <strong>Demo hesap</strong>

                    <p>
                        Backend bağlantısı tamamlanana kadar
                        demo hesabıyla uygulamayı test edebilirsin.
                    </p>

                    <button
                        type="button"
                        className="auth-demo-button"
                        onClick={handleDemoFill}
                        disabled={isLoading}
                    >
                        Demo Bilgilerini Doldur
                    </button>

                </div>

            </form>

            <div className="auth-switch">

                Hesabın yok mu?

                <Link
                    to="/register"
                    className="auth-link"
                >
                    Kayıt Ol
                </Link>

            </div>

        </>

    );

}

export default LoginForm;
