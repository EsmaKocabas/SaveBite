
import {
    createContext,
    useContext,
    useState
} from "react";

const ProductModalContext = createContext(null);

export function ProductModalProvider({ children }) {

    const [isAddModalOpen, setIsAddModalOpen] =
        useState(false);

    const openAddModal = () => {
        setIsAddModalOpen(true);
    };

    const closeAddModal = () => {
        setIsAddModalOpen(false);
    };

    return (
        <ProductModalContext.Provider
            value={{
                isAddModalOpen,
                openAddModal,
                closeAddModal
            }}
        >
            {children}
        </ProductModalContext.Provider>
    );
}
// eslint-disable-next-line react-refresh/only-export-components
export function useProductModal() {
    const context = useContext(ProductModalContext);

    if (!context) {
        throw new Error(
            "useProductModal, ProductModalProvider içerisinde kullanılmalıdır."
        );
    }

    return context;
}
