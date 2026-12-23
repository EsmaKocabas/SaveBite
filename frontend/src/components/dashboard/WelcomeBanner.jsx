
import { Leaf } from 'lucide-react';

function WelcomeBanner() {
    return (
        <section className="welcome-banner">
            <div className="welcome-content">

                <div className="welcome-badge">
                    <Leaf size={16} />
                    <span>SÜRDÜRÜLEBİLİR MUTFAK</span>
                </div>

                <h2>
                    Küçük adımlar,
                    <br />
                    büyük değişimler.
                </h2>

                <p>
                    Kilerindekileri değerlendir, israfı azalt.
                    <br />
                    Daha sürdürülebilir bir mutfak bugün başlar.
                </p>

            </div>
        </section>
    );
}

export default WelcomeBanner;
