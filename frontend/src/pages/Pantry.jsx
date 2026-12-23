import { useState } from "react";

import PantryHeader from "../components/pantry/PantryHeader";
import PantryStats from "../components/pantry/PantryStats";
import PantryFilters from "../components/pantry/PantryFilters";
import ProductGrid from "../components/pantry/ProductGrid";

import AddProductModal from "../components/pantry/AddProductModal";
import EditProductModal from "../components/pantry/EditProductModal";
import DeleteProductModal from "../components/pantry/DeleteProductModal";

import { useProductModal } from "../context/ProductModalContext";
import { useProducts } from "../context/ProductContext";

import { filterProducts } from "../utils/productUtils";

import "../styles/pantry.css";

const initialFilters = {
    search: "",
    category: "all",
    status: "all",
    sort: "expiry-asc"
};

function Pantry() {

    // Ortak ürün verileri ve işlemleri

    const {
        products,
        stats,
        isLoading,
        error,
        refreshProducts,
        addProduct,
        updateProduct,
        deleteProduct
    } = useProducts();

    // Filtre durumu

    const [filters, setFilters] =
        useState(initialFilters);

    // Düzenlenecek ürün

    const [editingProduct, setEditingProduct] =
        useState(null);

    // Silinecek ürün

    const [deletingProduct, setDeletingProduct] =
        useState(null);

    // Ürün ekleme penceresi

    const {
        isAddModalOpen,
        closeAddModal
    } = useProductModal();

    // Filtrelenen ürünler

    const filteredProducts =
        filterProducts(products, filters);

    // Filtre işlemleri

    const handleFilterChange = (name, value) => {

        setFilters((previousFilters) => ({
            ...previousFilters,
            [name]: value
        }));

    };

    const handleResetFilters = () => {

        setFilters(initialFilters);

    };

    // Yeni ürün ekleme

    const handleAddProduct = async (productData) => {

        await addProduct(productData);

        setFilters({
            ...initialFilters,
            sort: "newest"
        });

        closeAddModal();

    };

    // Ürün düzenleme penceresini açma

    const handleEditProduct = (product) => {

        setEditingProduct(product);

    };

    // Ürün düzenleme penceresini kapatma

    const handleCloseEditModal = () => {

        setEditingProduct(null);

    };

    // Düzenlenen ürünü kaydetme

    const handleUpdateProduct = async (updatedProduct) => {

        await updateProduct(updatedProduct);

        setEditingProduct(null);

    };

    // Ürün silme penceresini açma

    const handleDeleteProduct = (product) => {

        setDeletingProduct(product);

    };

    // Ürün silme penceresini kapatma

    const handleCloseDeleteModal = () => {

        setDeletingProduct(null);

    };

    // Ürün silme işlemini onaylama

    const handleConfirmDelete = async (productId) => {

        await deleteProduct(productId);

        setDeletingProduct(null);

    };

    return (
        <div className="pantry-page">

            <PantryHeader />

            <PantryStats stats={stats} />

            <PantryFilters
                filters={filters}
                onFilterChange={handleFilterChange}
                onResetFilters={handleResetFilters}
            />

            {/* Ürün yüklenme ve hata durumları */}

            {isLoading ? (

                <div
                    className="product-api-state"
                    role="status"
                >
                    Ürünler yükleniyor...
                </div>

            ) : error ? (

                <div
                    className="product-api-error"
                    role="alert"
                >

                    <p>{error}</p>

                    <button
                        type="button"
                        className="product-modal-submit"
                        onClick={refreshProducts}
                    >
                        Tekrar Dene
                    </button>

                </div>

            ) : (

                <ProductGrid
                    products={filteredProducts}
                    onEdit={handleEditProduct}
                    onDelete={handleDeleteProduct}
                    onResetFilters={handleResetFilters}
                />

            )}

            {/* Ürün ekleme penceresi */}

            {isAddModalOpen && (

                <AddProductModal
                    onClose={closeAddModal}
                    onSave={handleAddProduct}
                />

            )}

            {/* Ürün düzenleme penceresi */}

            {editingProduct && (

                <EditProductModal
                    key={editingProduct.id}
                    product={editingProduct}
                    onClose={handleCloseEditModal}
                    onSave={handleUpdateProduct}
                />

            )}

            {/* Ürün silme penceresi */}

            {deletingProduct && (

                <DeleteProductModal
                    product={deletingProduct}
                    onClose={handleCloseDeleteModal}
                    onConfirm={handleConfirmDelete}
                />

            )}

        </div>
    );
}

export default Pantry;