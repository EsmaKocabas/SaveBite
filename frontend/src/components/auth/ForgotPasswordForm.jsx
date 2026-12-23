
import { useState } from "react";

import {
    Mail,
    ArrowLeft,
    ArrowRight,
    Info,
    CircleAlert,
    LoaderCircle
} from "lucide-react";

import { Link } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import { isValidEmail } from "../../utils/authUtils";

function ForgotPasswordForm() {

    const { forgotPassword, isLoading } = useAuth();

    const [email, setEmail] = useState("");

    const [error, setError] = useState("");

    const [message, setMessage] = useState("");

    const handleSubmit = async (event) => {

        event.preventDefault();

        if (isLoading) return;

        setError("");

        setMessage("");

        if (!isValidEmail(email)) {

            setError(
                "Geçerli bir e-posta adresi giriniz."
            );

            return;

        }

        try {

            const result = await forgotPassword(email);

            setMessage(result.message);

        } catch (requestError) {

            setError(requestError.message);

        }

    };

    return (

        <>

            <form
                className="auth-form"
                onSubmit={handleSubmit}
                noValidate
            >

                {message && (

                    <div
                        className="auth-alert auth-alert-info"
                        role="status"
                    >

                        <Info size={20} />

                        <span>{message}</span>

                    </div>

                )}

                {error && (

                    <div
                        className="auth-alert auth-alert-error"
                        role="alert"
                    >

                        <CircleAlert size={20} />

                        <span>{error}</span>

                    </div>

                )}

                <div className="auth-field">

                    <label htmlFor="reset-email">
                        E-posta
                    </label>

                    <div
                        className={`auth-input-wrapper ${error ? "has-error" : ""
                            }`}
                    >

                        <Mail size={19} />

                        <input
                            id="reset-email"
                            type="email"
                            value={email}
                            placeholder="ornek@savebite.com"
                            autoComplete="email"
                            aria-invalid={Boolean(error)}
                            onChange={(event) => {

                                setEmail(event.target.value);

                                setError("");

                                setMessage("");

                            }}
                        />

                    </div>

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
                            İşleniyor...
                        </>

                    ) : (

                        <>
                            Sıfırlama Bağlantısı İste
                            <ArrowRight size={20} />
                        </>

                    )}

                </button>

            </form>

            <Link
                to="/login"
                className="auth-back-link"
            >

                <ArrowLeft size={18} />

                Giriş Sayfasına Dön

            </Link>

        </>

    );

}

export default ForgotPasswordForm;
