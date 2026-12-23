
import AuthLayout from "../components/auth/AuthLayout";

import ForgotPasswordForm from "../components/auth/ForgotPasswordForm";

function ForgotPassword() {

    return (

        <AuthLayout
            title="Şifreni mi unuttun?"
            description="Hesabına ait e-posta adresini girerek şifre sıfırlama işlemini başlat."
        >

            <ForgotPasswordForm />

        </AuthLayout>

    );

}

export default ForgotPassword;
