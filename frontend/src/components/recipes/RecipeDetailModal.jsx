
import { useEffect, useRef } from "react";

import {
    X,
    ChefHat,
    Clock,
    Users,
    Gauge,
    CircleCheck,
    CircleAlert,
    Leaf,
    Package
} from "lucide-react";

function RecipeDetailModal({
    recipe,
    onClose,
    onGoToPantry
}) {

    const dialogRef = useRef(null);

    useEffect(() => {

        const dialog = dialogRef.current;

        dialog.showModal();

        return () => {
            dialog.close();
        };

    }, []);

    return (
        <dialog
            ref={dialogRef}
            className="recipe-detail-modal"
            aria-labelledby="recipe-detail-title"
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >

            <div className="recipe-detail-inner">

                <header className="recipe-detail-header">

                    <h2 id="recipe-detail-title">
                        Tarif Detayları
                    </h2>

                    <button
                        type="button"
                        className="recipe-detail-close"
                        aria-label="Tarif detaylarını kapat"
                        onClick={onClose}
                    >
                        <X size={23} />
                    </button>

                </header>

                <div className="recipe-detail-image">

                    {recipe.image ? (
                        <img
                            src={recipe.image}
                            alt={recipe.name}
                        />
                    ) : (
                        <ChefHat size={70} />
                    )}

                </div>

                <div className="recipe-detail-intro">

                    <h2>{recipe.name}</h2>

                    <p>{recipe.description}</p>

                    <div className="recipe-card-meta">

                        <span>
                            <Clock size={18} />
                            {recipe.duration} dakika
                        </span>

                        <span>
                            <Users size={18} />
                            {recipe.servings} kişilik
                        </span>

                        <span>
                            <Gauge size={18} />
                            {recipe.difficulty}
                        </span>

                    </div>

                </div>

                <div className="recipe-detail-match">

                    <strong>
                        Malzeme Uyumu:
                        {" %"}{recipe.matchPercentage}
                    </strong>

                    <p>
                        {recipe.availableIngredients.length}
                        {" / "}
                        {recipe.ingredients.length}
                        {" ana malzeme kilerinde."}
                    </p>

                    <small>
                        Miktar yeterliliğini ve temel mutfak
                        malzemelerini ayrıca kontrol et.
                    </small>

                </div>

                <section className="recipe-detail-section">

                    <h3>Gerekli Malzemeler</h3>

                    <div className="recipe-ingredient-list">

                        {recipe.ingredients.map((ingredient) => {

                            const available =
                                recipe.availableIngredients.some(
                                    (item) =>
                                        item.name === ingredient.name
                                );

                            return (
                                <div
                                    key={ingredient.name}
                                    className={
                                        `recipe-ingredient ${available
                                            ? "available"
                                            : "missing"
                                        }`
                                    }
                                >

                                    {available ? (
                                        <CircleCheck size={20} />
                                    ) : (
                                        <CircleAlert size={20} />
                                    )}

                                    <div className="recipe-ingredient-name">
                                        <strong>
                                            {ingredient.name}
                                        </strong>

                                        <small>
                                            {available
                                                ? "Kilerinde var"
                                                : "Eksik malzeme"}
                                        </small>
                                    </div>

                                    <span>
                                        {ingredient.amount}
                                    </span>

                                </div>
                            );

                        })}

                    </div>

                </section>

                <section className="recipe-detail-section">

                    <h3>Temel Mutfak Malzemeleri</h3>

                    <p>
                        {recipe.pantryStaples.join(", ")}
                    </p>

                </section>

                {recipe.preventsWaste && (

                    <section className="recipe-detail-priority">

                        <Leaf size={24} />

                        <div>
                            <strong>
                                Gıda İsrafını Önle
                            </strong>

                            <p>
                                Son tüketim tarihi yaklaşan
                                şu malzemeleri değerlendirebilirsin:
                                {" "}
                                {recipe.priorityIngredients
                                    .map((item) => item.name)
                                    .join(", ")}
                            </p>
                        </div>

                    </section>

                )}

                <section className="recipe-detail-section">

                    <h3>Hazırlanışı</h3>

                    <div className="recipe-instructions">

                        {recipe.instructions.map(
                            (instruction, index) => (

                                <div
                                    key={index}
                                    className="recipe-instruction"
                                >

                                    <span>{index + 1}</span>

                                    <p>{instruction}</p>

                                </div>

                            )
                        )}

                    </div>

                </section>

                <footer className="recipe-detail-footer">

                    <button
                        type="button"
                        className="recipe-secondary-button"
                        onClick={onClose}
                    >
                        Kapat
                    </button>

                    <button
                        type="button"
                        className="recipe-view-button"
                        onClick={onGoToPantry}
                    >
                        <Package size={18} />
                        Kilerime Git
                    </button>

                </footer>

            </div>

        </dialog>
    );
}

export default RecipeDetailModal;
