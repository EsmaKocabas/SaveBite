
import { useState } from "react";

import {
    Lock,
    Eye,
    EyeOff
} from "lucide-react";

function PasswordInput({
    id,
    label,
    value,
    onChange,
    error,
    placeholder = "Şifrenizi giriniz",
    autoComplete = "current-password"
}) {

    const [isVisible, setIsVisible] = useState(false);

    return (

        <div className="auth-field">

            <label htmlFor={id}>
                {label}
            </label>

            <div
                className={`auth-input-wrapper ${error ? "has-error" : ""
                    }`}
            >

                <Lock size={19} />

                <input
                    id={id}
                    name={id}
                    type={isVisible ? "text" : "password"}
                    value={value}
                    placeholder={placeholder}
                    onChange={onChange}
                    autoComplete={autoComplete}
                    aria-invalid={Boolean(error)}
                    aria-describedby={
                        error ? `${id}-error` : undefined
                    }
                />

                <button
                    type="button"
                    className="auth-password-toggle"
                    aria-label={
                        isVisible
                            ? "Şifreyi gizle"
                            : "Şifreyi göster"
                    }
                    aria-pressed={isVisible}
                    onClick={() =>
                        setIsVisible((previous) => !previous)
                    }
                >

                    {isVisible
                        ? <EyeOff size={20} />
                        : <Eye size={20} />
                    }

                </button>

            </div>

            {error && (

                <span
                    id={`${id}-error`}
                    className="auth-field-error"
                >
                    {error}
                </span>

            )}

        </div>

    );

}

export default PasswordInput;
