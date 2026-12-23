
import AuthLayout from "../components/auth/AuthLayout";

import RegisterForm from "../components/auth/RegisterForm";

function Register() {

    return (

        <AuthLayout
            title="Hesap Oluştur"
            description="SaveBite ailesine katıl ve sürdürülebilirlik yolculuğuna başla."
            marketingTitle="Sürdürülebilir bir geleceğe ilk adım."
        >

            <RegisterForm />

        </AuthLayout>

    );

}

export default Register;
