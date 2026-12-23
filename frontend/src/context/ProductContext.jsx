import {
    createContext,
    useContext,
    useState,
    useEffect,
    useMemo
} from "react";

import { useAuth } from "./AuthContext";
import { getProductStatuses } from "../services/productStatusService";

import {
    getProducts,
    createProduct,
    editProduct,
    removeProduct
} from "../services/productService";

import {
    calculateProductStats
} from "../utils/productUtils";

const ProductContext = createContext(null);

export function ProductProvider({ children }) {

    const { user, isAuthenticated } = useAuth();

    return (
        <ProductSessionProvider
            key={user?.id ?? "guest"}
            userId={user?.id}
            isAuthenticated={isAuthenticated}
        >
            {children}
        </ProductSessionProvider>
    );
}

function ProductSessionProvider({
    children,
    userId,
    isAuthenticated
}) {

    const [products, setProducts] = useState([]);

    const [isLoading, setIsLoading] = useState(
        isAuthenticated
    );

    const [error, setError] = useState("");

    const [reloadCount, setReloadCount] = useState(0);

    // Kullanıcıya ait ürünleri getir

    useEffect(() => {

        if (!isAuthenticated || !userId) {
            return;
        }

        let active = true;

        const loadProducts = async () => {

            try {

                const data = await getProducts();

                if (active) {

                    const ownProducts = data.filter(
                        (product) =>
                            product.userId != null &&
                            String(product.userId) ===
                            String(userId)
                    );

                    setProducts(ownProducts);

                    setError("");
                }

            } catch (requestError) {

                if (active) {
                    setError(requestError.message);
                }

            } finally {

                if (active) {
                    setIsLoading(false);
                }
            }
        };

        loadProducts();

        return () => {
            active = false;
        };

    }, [isAuthenticated, userId, reloadCount]);

    // SKT API'si: yalnızca oturum sahibinin ürün ID'leri eşleşir.
    // Ürün ekleme/düzenleme/silme sonrası otomatik güncellenir.
    const [statusResult, setStatusResult] = useState(null);
    const canLoadStatus = isAuthenticated && Boolean(userId) &&
        !isLoading && !error && products.length > 0;

    useEffect(() => {
        if (!canLoadStatus) return;
        const controller = new AbortController();

        getProductStatuses(products, { signal: controller.signal })
            .then((data) => {
                if (!controller.signal.aborted) {
                    setStatusResult({ products, data, error: "" });
                }
            })
            .catch((requestError) => {
                if (!controller.signal.aborted) {
                    setStatusResult({
                        products,
                        data: new Map(),
                        error: requestError.message || "SKT durumları alınamadı."
                    });
                }
            });

        return () => controller.abort();
    }, [canLoadStatus, products]);

    const statusById = useMemo(() =>
        canLoadStatus && statusResult?.products === products
            ? statusResult.data : new Map(),
        [canLoadStatus, statusResult, products]
    );
    const statusLoading = canLoadStatus && statusResult?.products !== products;
    const statusError = canLoadStatus && statusResult?.products === products
        ? statusResult.error : "";

    // Ürünleri yeniden yükle

    const refreshProducts = () => {

        setIsLoading(true);

        setError("");

        setReloadCount((previous) => previous + 1);
    };

    // Ürün istatistikleri

    const stats = calculateProductStats(products);

    // Yeni ürün ekleme

    const addProduct = async (productData) => {

        if (!isAuthenticated || !userId) throw new Error("Oturum açmalısın.");
        const newProduct = await createProduct(productData);
        if (newProduct.userId == null || String(newProduct.userId) !== String(userId)) {
            throw new Error("Ürün sahipliği doğrulanamadı. Kiler verilerini yenile.");
        }

        setProducts((previous) => [
            newProduct,
            ...previous
        ]);

        return newProduct;
    };

    // Ürün güncelleme

    const updateProduct = async (updatedProduct) => {

        if (!isAuthenticated || !products.some((product) => product.id === updatedProduct.id)) {
            throw new Error("Bu ürün kilerinde bulunmuyor.");
        }
        const savedProduct = await editProduct(updatedProduct);
        if (savedProduct.userId == null || String(savedProduct.userId) !== String(userId)) {
            throw new Error("Ürün sahipliği doğrulanamadı. Kiler verilerini yenile.");
        }

        setProducts((previous) =>
            previous.map((product) =>
                product.id === savedProduct.id
                    ? savedProduct
                    : product
            )
        );

        return savedProduct;
    };

    // Ürün silme

    const deleteProduct = async (productId) => {

        if (!isAuthenticated || !products.some((product) => product.id === productId)) {
            throw new Error("Bu ürün kilerinde bulunmuyor.");
        }
        await removeProduct(productId);

        setProducts((previous) =>
            previous.filter(
                (product) => product.id !== productId
            )
        );
    };

    // ID ile ürün bulma

    const getProductById = (productId) => {

        return products.find(
            (product) => product.id === productId
        );
    };

    return (

        <ProductContext.Provider
            value={{
                products,
                stats,
                isLoading,
                error,
                refreshProducts,
                statusById,
                statusLoading,
                statusError,
                addProduct,
                updateProduct,
                deleteProduct,
                getProductById
            }}
        >

            {children}

        </ProductContext.Provider>

    );
}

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