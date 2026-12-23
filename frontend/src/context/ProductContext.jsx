
import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import { mockProducts } from "../data/mockProducts";

import {
    calculateProductStats,
    getProductStatus
} from "../utils/productUtils";

const ProductContext = createContext(null);

const STORAGE_KEY = "savebite-inventory";

// Kaydedilen verileri yükleme

function loadProductData() {

    try {

        const savedData = localStorage.getItem(STORAGE_KEY);

        if (savedData) {

            const parsed = JSON.parse(savedData);

            return {

                products: Array.isArray(parsed.products)
                    ? parsed.products
                    : mockProducts,

                wasteHistory: Array.isArray(parsed.wasteHistory)
                    ? parsed.wasteHistory.map((record) => ({
                        ...record,
                        outcome: record.outcome ?? record.action,
                        recordedAt: record.recordedAt ?? record.actionDate
                    }))
                    : []

            };

        }

    } catch (error) {

        console.error("Kiler verileri okunamadı:", error);

    }

    return {
        products: mockProducts,
        wasteHistory: []
    };

}

export function ProductProvider({ children }) {

    // State yönetimi

    const [inventory, setInventory] =
        useState(loadProductData);

    const { products, wasteHistory } = inventory;

    const setProducts = (updater) => {

        setInventory((previous) => ({

            ...previous,

            products: typeof updater === "function"
                ? updater(previous.products)
                : updater

        }));

    };

    // Verileri localStorage içerisinde saklama

    useEffect(() => {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(inventory)
            );

        } catch (error) {

            console.error("Kiler kaydedilemedi:", error);

        }

    }, [inventory]);

    // Ürün istatistikleri

    const stats = calculateProductStats(products);

    // Yeni ürün ekleme

    const addProduct = (productData) => {

        const today = new Date();

        const year = today.getFullYear();

        const month = String(
            today.getMonth() + 1
        ).padStart(2, "0");

        const day = String(
            today.getDate()
        ).padStart(2, "0");

        const newProduct = {

            id: crypto.randomUUID(),

            ...productData,

            addedDate: `${year}-${month}-${day}`,

            image: null

        };

        setProducts((previousProducts) => [

            newProduct,

            ...previousProducts

        ]);

        return newProduct;

    };

    // Ürün güncelleme

    const updateProduct = (updatedProduct) => {

        setProducts((previousProducts) =>

            previousProducts.map((product) =>

                product.id === updatedProduct.id

                    ? updatedProduct

                    : product

            )

        );

    };

    // Ürün silme

    const deleteProduct = (productId) => {

        setProducts((previousProducts) =>

            previousProducts.filter((product) =>

                product.id !== productId

            )

        );

    };

    // ID değerine göre ürün bulma

    const getProductById = (productId) => {

        return products.find(

            (product) => product.id === productId

        );

    };

    // Tüketim ve israf işlemlerini kaydetme

    const recordProductOutcome = (
        productId,
        outcome,
        reason = ""
    ) => {

        if (!["consumed", "wasted"].includes(outcome)) {

            return;

        }

        const recordId = crypto.randomUUID();

        const recordedAt = new Date().toISOString();

        setInventory((previous) => {

            const product = previous.products.find(

                (item) => item.id === productId

            );

            if (!product) {

                return previous;

            }

            const status = getProductStatus(
                product.expiryDate
            );

            // SKT geçmiş ürünlerin tüketildi
            // olarak işaretlenmesini engelle

            if (
                outcome === "consumed" &&
                status.type === "expired"
            ) {

                return previous;

            }

            // İşlem geçmişi kaydı

            const record = {

                id: recordId,

                productId: product.id,

                name: product.name,

                category: product.category,

                quantity: product.quantity,

                unit: product.unit,

                expiryDate: product.expiryDate,

                outcome,

                reason,

                recordedAt

            };

            // Ürünü kilerden kaldır
            // ve işlem geçmişine ekle

            return {

                products: previous.products.filter(

                    (item) => item.id !== productId

                ),

                wasteHistory: [

                    record,

                    ...previous.wasteHistory

                ]

            };

        });

    };

    // Context değerlerini paylaşma

    return (

        <ProductContext.Provider

            value={{

                products,

                stats,

                addProduct,

                updateProduct,

                deleteProduct,

                getProductById,

                wasteHistory,

                recordProductOutcome

            }}

        >

            {children}

        </ProductContext.Provider>

    );

}

// Context kullanım hook'u

// eslint-disable-next-line react-refresh/only-export-components
export function useProducts() {

    const context = useContext(ProductContext);

    if (!context) {

        throw new Error(
            "useProducts, ProductProvider içerisinde kullanılmalıdır."
        );

    }

    return context;

}
