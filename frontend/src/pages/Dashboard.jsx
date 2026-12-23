
import WelcomeBanner from "../components/dashboard/WelcomeBanner";
import StatsCards from "../components/dashboard/StatsCards";
import PantryChart from "../components/dashboard/PantryChart";
import PriorityProducts from "../components/dashboard/PriorityProducts";
import RecipeCards from "../components/dashboard/RecipeCards";
import ZeroWasteImpact from "../components/dashboard/ZeroWasteImpact";

import "../styles/dashboard.css";

function Dashboard() {

    const stats = {
        total: 24,
        urgent: 3,
        warning: 5,
        fresh: 15,
        expired: 1
    };

    return (
        <div className="dashboard">

            <WelcomeBanner />

            <StatsCards />

            <PantryChart />

            <PriorityProducts />

            <RecipeCards />

            <ZeroWasteImpact />

        </div>
    );
}

export default Dashboard;
