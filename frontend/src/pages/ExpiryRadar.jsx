
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import RadarHeader from "../components/radar/RadarHeader";
import RadarStats from "../components/radar/RadarStats";
import RadarFilters from "../components/radar/RadarFilters";
import RadarProductList from "../components/radar/RadarProductList";
import RadarProductDetailModal from "../components/radar/RadarProductDetailModal";

import AddProductModal from "../components/pantry/AddProductModal";
import EditProductModal from "../components/pantry/EditProductModal";
import DeleteProductModal from "../components/pantry/DeleteProductModal";

import { useProducts } from "../context/ProductContext";
import { useProductModal } from "../context/ProductModalContext";

import "../styles/pantry.css";
import "../styles/radar.css";

const validStatuses = [
    "all",
    "expired",
    "urgent",
    "warning",
    "fresh"
];

function ExpiryRadar() {

    // Ortak ürün yönetimi

    const {
        addProduct,
        updateProduct,
        deleteProduct
    } = useProducts();

    // Ürün ekleme modalı kontrolü

    const {
        isAddModalOpen,
        closeAddModal
    } = useProductModal();

    // Filtreleme state'i



    // ========================================
    // FİLTRELEME İŞLEMLERİ
    // ========================================

    const [searchParams, setSearchParams] =
        useSearchParams();

    const requestedStatus = searchParams.get("status");

    const activeStatus = validStatuses.includes(
        requestedStatus
    )
        ? requestedStatus
        : "all";

    const [search, setSearch] = useState("");

    const [sort, setSort] = useState("expiry-asc");

    // Filtreleri birleştir

    const filters = {
        search: search,
        status: activeStatus,
        sort: sort
    };

    // Filtre değişikliklerini yönet

    const handleFilterChange = (updatedFilters) => {

        setSearch(updatedFilters.search);

        setSort(updatedFilters.sort);

        if (updatedFilters.status !== activeStatus) {

            const params = new URLSearchParams(searchParams);

            if (updatedFilters.status === "all") {

                params.delete("status");

            } else {

                params.set(
                    "status",
                    updatedFilters.status
                );

            }

            setSearchParams(params, {
                replace: true
            });

        }

    };



    // Modal state'leri

    const [selectedProduct, setSelectedProduct] =
        useState(null);

    const [editingProduct, setEditingProduct] =
        useState(null);

    const [deletingProduct, setDeletingProduct] =
        useState(null);

    // ========================================
    // ÜRÜN EKLEME İŞLEMLERİ
    // ========================================

    const handleAddProduct = (productData) => {

        addProduct(productData);

        closeAddModal();

    };

    // ========================================
    // ÜRÜN DETAY İŞLEMLERİ
    // ========================================

    const handleViewProduct = (product) => {

        setSelectedProduct(product);

    };

    const handleCloseDetail = () => {

        setSelectedProduct(null);

    };

    // ========================================
    // ÜRÜN DÜZENLEME İŞLEMLERİ
    // ========================================

    const handleEditProduct = (product) => {

        setEditingProduct(product);

    };

    const handleCloseEdit = () => {

        setEditingProduct(null);

    };

    const handleUpdateProduct = (updatedProduct) => {

        updateProduct({
            ...editingProduct,
            ...updatedProduct
        });

        setEditingProduct(null);

    };

    // ========================================
    // ÜRÜN SİLME İŞLEMLERİ
    // ========================================

    const handleDeleteProduct = (product) => {

        setDeletingProduct(product);

    };

    const handleCloseDelete = () => {

        setDeletingProduct(null);

    };

    const handleConfirmDelete = () => {

        if (!deletingProduct) {
            return;
        }

        deleteProduct(deletingProduct.id);

        setDeletingProduct(null);

    };

    return (
        <div className="radar-page">

            <RadarHeader />

            <RadarStats />

            <RadarFilters
                filters={filters}
                onFilterChange={handleFilterChange}
            />

            <RadarProductList
                filters={filters}
                onView={handleViewProduct}
                onEdit={handleEditProduct}
                onDelete={handleDeleteProduct}
            />

            {/* Ürün ekleme penceresi */}

            {isAddModalOpen && (

                <AddProductModal
                    onClose={closeAddModal}
                    onSave={handleAddProduct}
                />

            )}

            {/* Ürün detay penceresi */}

            {selectedProduct && (

                <RadarProductDetailModal
                    product={selectedProduct}
                    onClose={handleCloseDetail}
                />

            )}

            {/* Ürün düzenleme penceresi */}

            {editingProduct && (

                <EditProductModal
                    product={editingProduct}
                    onClose={handleCloseEdit}
                    onSave={handleUpdateProduct}
                />

            )}

            {/* Ürün silme penceresi */}

            {deletingProduct && (

                <DeleteProductModal
                    product={deletingProduct}
                    onClose={handleCloseDelete}
                    onConfirm={handleConfirmDelete}
                />

            )}

        </div>
    );
}

export default ExpiryRadar;
