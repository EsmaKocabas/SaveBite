
import AuthLayout from "../components/auth/AuthLayout";

import LoginForm from "../components/auth/LoginForm";

function Login() {

    return (

        <AuthLayout
            title="Tekrar hoş geldin!"
            description="SaveBite hesabına giriş yap ve sürdürülebilir mutfak yolculuğuna devam et."
        >

            <LoginForm />

        </AuthLayout>

    );

}

export default Login;
