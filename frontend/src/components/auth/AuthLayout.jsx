
import {
    Leaf,
    CircleCheck,
    Sprout
} from "lucide-react";

import { Link } from "react-router-dom";

import bannerImage from "../../assets/dashboard-banner.png";

import "../../styles/auth.css";

const features = [
    "Kilerini kolayca yönet",
    "Gıda israfını azalt",
    "Elindeki malzemelerle tarifler keşfet"
];

function AuthLayout({
    children,
    title,
    description,
    marketingTitle = "Gıdanı koru, geleceği koru."
}) {

    return (

        <div className="auth-page">

            <aside className="auth-visual">

                <Link
                    to="/login"
                    className="auth-brand"
                >

                    <div className="auth-brand-icon">
                        <Leaf size={28} />
                    </div>

                    <span>SaveBite.</span>

                </Link>

                <div className="auth-visual-content">

                    <div className="auth-visual-badge">
                        <Sprout size={17} />
                        SÜRDÜRÜLEBİLİR MUTFAK
                    </div>

                    <h1>{marketingTitle}</h1>

                    <p>
                        Sürdürülebilir bir mutfak için
                        küçük adımlarla büyük değişimler yarat.
                    </p>

                    <div className="auth-illustration">

                        <img
                            src={bannerImage}
                            alt="Sürdürülebilir mutfak ve taze sebzeler"
                        />

                    </div>

                    <div className="auth-features">

                        {features.map((feature) => (

                            <div
                                key={feature}
                                className="auth-feature"
                            >

                                <CircleCheck size={21} />

                                <span>{feature}</span>

                            </div>

                        ))}

                    </div>

                </div>

                <footer className="auth-visual-footer">
                    © {new Date().getFullYear()} SaveBite
                </footer>

            </aside>

            <main className="auth-main">

                <div className="auth-form-container">

                    <Link
                        to="/login"
                        className="auth-mobile-brand"
                    >
                        <Leaf size={28} />
                        SaveBite.
                    </Link>

                    <header className="auth-form-header">

                        <h2>{title}</h2>

                        <p>{description}</p>

                    </header>

                    {children}

                </div>

            </main>

        </div>

    );

}

export default AuthLayout;
