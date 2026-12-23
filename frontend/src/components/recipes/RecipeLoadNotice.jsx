import { useRecipes } from "../../context/RecipeContext";
import "../../styles/recipes.css";

function RecipeLoadNotice() {
    const {
        isLoading, error, refreshRecipes,
        productLoading, productError, refreshProducts
    } = useRecipes();

    if (isLoading) return <div className="recipe-data-state" role="status">Tarifler yükleniyor...</div>;
    if (error) return (
        <div className="recipe-data-state" role="alert">
            <span>Tarifler alınamadı: {error}</span>
            <button type="button" className="recipe-secondary-button" onClick={refreshRecipes}>Tekrar Dene</button>
        </div>
    );
    if (productLoading) return <div className="recipe-data-state" role="status">Kiler bilgileri yükleniyor...</div>;
    if (productError) return (
        <div className="recipe-data-state" role="alert">
            <span>Kiler bilgileri alınamadı. Malzeme uyumu hesaplanamadı.</span>
            <button type="button" className="recipe-secondary-button" onClick={refreshProducts}>Tekrar Dene</button>
        </div>
    );
    return null;
}

export default RecipeLoadNotice;