
import { useState } from "react";

import { Link } from "react-router-dom";

import { Package, ArrowRight } from "lucide-react";

import ZeroWasteHeader from "../components/zeroWaste/ZeroWasteHeader";

import ZeroWasteStats from "../components/zeroWaste/ZeroWasteStats";

import WasteChart from "../components/zeroWaste/WasteChart";

import AtRiskProducts from "../components/zeroWaste/AtRiskProducts";

import WasteActionModal from "../components/zeroWaste/WasteActionModal";

import WasteHistory from "../components/zeroWaste/WasteHistory";

import WasteTips from "../components/zeroWaste/WasteTips";

import { useProducts } from "../context/ProductContext";

import {
    getAtRiskProducts,
    calculateWasteStats
} from "../utils/wasteUtils";

import "../styles/zeroWaste.css";

function ZeroWaste() {

    const {
        products,
        wasteHistory,
        recordProductOutcome
    } = useProducts();

    const [selectedAction, setSelectedAction] =
        useState(null);

    const [successMessage, setSuccessMessage] =
        useState("");

    const stats = calculateWasteStats(
        products,
        wasteHistory
    );

    const atRiskProducts = getAtRiskProducts(
        products
    );

    const handleAction = (product, outcome) => {

        setSelectedAction({
            product,
            outcome
        });

        setSuccessMessage("");

    };

    const handleCloseModal = () => {

        setSelectedAction(null);

    };

    const handleConfirmAction = (
        productId,
        outcome,
        reason
    ) => {

        const product = products.find(
            (item) => item.id === productId
        );

        if (!product) {

            setSelectedAction(null);

            return;

        }

        recordProductOutcome(
            productId,
            outcome,
            reason
        );

        setSelectedAction(null);

        setSuccessMessage(

            outcome === "consumed"

                ? `${product.name} tüketildi olarak kaydedildi.`

                : `${product.name} israf olarak kaydedildi.`

        );

    };

    return (

        <div className="zw-page">

            <ZeroWasteHeader />

            <ZeroWasteStats stats={stats} />

            {successMessage && (

                <div
                    className="zw-success-message"
                    role="status"
                >

                    <span>{successMessage}</span>

                    <button
                        type="button"
                        onClick={() => setSuccessMessage("")}
                    >
                        Kapat
                    </button>

                </div>

            )}

            <WasteChart stats={stats} />

            <AtRiskProducts
                products={atRiskProducts}
                onAction={handleAction}
            />

            <WasteHistory history={wasteHistory} />

            <WasteTips />

            <div className="zw-bottom-navigation">

                <Link
                    to="/pantry"
                    className="zw-button zw-secondary-button"
                >

                    <Package size={19} />

                    Kilerime Git

                    <ArrowRight size={18} />

                </Link>

            </div>

            {selectedAction && (

                <WasteActionModal
                    key={
                        `${selectedAction.product.id}-${selectedAction.outcome}`
                    }
                    product={selectedAction.product}
                    outcome={selectedAction.outcome}
                    onClose={handleCloseModal}
                    onConfirm={handleConfirmAction}
                />

            )}

        </div>

    );

}

export default ZeroWaste;
