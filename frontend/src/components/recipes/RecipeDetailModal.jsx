import { useEffect, useRef } from "react";
import { X, ChefHat, Clock, CircleCheck, CircleAlert, Leaf, Package } from "lucide-react";

function RecipeDetailModal({ recipe, onClose, onGoToPantry }) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        dialog.showModal();
        return () => dialog.close();
    }, []);

    return (
        <dialog ref={dialogRef} className="recipe-detail-modal" aria-labelledby="recipe-detail-title"
            onCancel={(event) => { event.preventDefault(); onClose(); }}
            onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
            <div className="recipe-detail-inner">
                <header className="recipe-detail-header">
                    <h2 id="recipe-detail-title">Tarif Detayları</h2>
                    <button type="button" className="recipe-detail-close" aria-label="Tarif detaylarını kapat" onClick={onClose}>
                        <X size={23} />
                    </button>
                </header>

                <div className="recipe-detail-image" aria-hidden="true"><ChefHat size={70} /></div>

                <div className="recipe-detail-intro">
                    <h2>{recipe.name}</h2>
                    <div className="recipe-card-meta">
                        <span><Clock size={18} />{recipe.duration != null ? `${recipe.duration} dakika` : "Süre belirtilmemiş"}</span>
                    </div>
                    <p>Veri setindeki özgün tarif bilgileri.</p>
                </div>

                <div className="recipe-detail-match">
                    <strong>Listelenen malzeme uyumu: {recipe.matchKnown ? `%${recipe.matchPercentage}` : "Hesaplanamadı"}</strong>
                    {recipe.matchKnown && (
                        <p>{recipe.availableIngredients.length} / {recipe.ingredients.length} malzeme adı eşleşiyor.</p>
                    )}
                    <small>
                        Veri setinde tüm malzemeler ve miktarlar bulunmayabilir.
                        Hazırlamadan önce tam tarifi, miktarları ve pişirme koşullarını doğrula.
                    </small>
                </div>

                <section className="recipe-detail-section">
                    <h3>Veri Setindeki Malzemeler</h3>
                    {recipe.ingredients.length === 0 && <p>Malzeme bilgisi bulunmuyor.</p>}
                    <div className="recipe-ingredient-list">
                        {recipe.ingredients.map((ingredient) => {
                            const available = recipe.availableIngredients.some((item) => item.name === ingredient.name);
                            return (
                                <div key={ingredient.name} className={`recipe-ingredient ${available ? "available" : "missing"}`}>
                                    {available ? <CircleCheck size={20} /> : <CircleAlert size={20} />}
                                    <div className="recipe-ingredient-name">
                                        <strong>{ingredient.name}</strong>
                                        <small>{!recipe.matchKnown ? "Uyum bilinmiyor" : available ? "Kilerde eşleşiyor" : "Kilerde uygun eşleşme yok"}</small>
                                    </div>
                                    <span>Miktar belirtilmemiş</span>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {recipe.preventsWaste && (
                    <section className="recipe-detail-priority">
                        <Leaf size={24} />
                        <div>
                            <strong>SKT Yaklaşan Eşleşmeler · Puan: {recipe.priorityScore}</strong>
                            <p>{recipe.priorityIngredients.map((item) => item.name).join(", ")}</p>
                        </div>
                    </section>
                )}

                <section className="recipe-detail-section">
                    <h3>Hazırlanış Notları (Özgün Dil)</h3>
                    {recipe.instructions.length === 0 && <p>Hazırlama bilgisi bulunmuyor.</p>}
                    <ol className="recipe-instructions">
                        {recipe.instructions.map((instruction, index) => (
                            <li key={index} className="recipe-instruction">
                                <span aria-hidden="true">{index + 1}</span>
                                <p>{instruction}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                <footer className="recipe-detail-footer">
                    <button type="button" className="recipe-secondary-button" onClick={onClose}>Kapat</button>
                    <button type="button" className="recipe-view-button" onClick={onGoToPantry}>
                        <Package size={18} /> Kilerime Git
                    </button>
                </footer>
            </div>
        </dialog>
    );
}

export default RecipeDetailModal;