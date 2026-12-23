import { CircleCheck, Circle } from "lucide-react";

import {
    getPasswordStrength
} from "../../utils/authUtils";

function PasswordStrength({ password }) {

    const strength = getPasswordStrength(password);

    const requirements = [
        {
            label: "En az 8 karakter",
            met: strength.rules.minLength
        },
        {
            label: "En az bir büyük harf",
            met: strength.rules.uppercase
        },
        {
            label: "En az bir rakam",
            met: strength.rules.number
        },
        {
            label: "En az bir özel karakter (!, ?, @, #...)",
            met: strength.rules.special
        }
    ];

    return (
        <div className="auth-password-strength">

            <div className="auth-strength-track">

                <div
                    className={`auth-strength-fill ${strength.type}`}
                    style={{
                        width: `${strength.percentage}%`
                    }}
                />

            </div>

            <div className="auth-strength-description">

                <span>Şifre gücü</span>

                <strong className={strength.type}>
                    {strength.label}
                </strong>

            </div>

            <div className="auth-password-requirements">

                {requirements.map(({ label, met }) => (

                    <div
                        key={label}
                        className={`auth-password-rule ${met ? "met" : ""
                            }`}
                    >

                        {met
                            ? <CircleCheck size={15} />
                            : <Circle size={15} />
                        }

                        <span>{label}</span>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default PasswordStrength;