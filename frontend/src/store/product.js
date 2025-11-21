import { create } from 'zustand';

export const useProductStore = create((set) => ({
    products: [],

    createProduct: async (newProduct) => {
        if (!newProduct.name || !newProduct.price || !newProduct.image) {
            return { success: false, message: "Please fill in all fields" };
        }

        try {
            const res = await fetch("/api/products", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: newProduct.name,
                    price: parseFloat(newProduct.price),
                    image: newProduct.image
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                return { success: false, message: data.message || "Failed to create product" };
            }

            set((state) => ({ products: [...state.products, data.data] }));
            return { success: true, message: "Product created successfully" };

        } catch (error) {
            return { success: false, message: error.message };
        }
    },
    fetchProducts: async () => {
        try {
            const res = await fetch("/api/products");
            const data = await res.json();
            console.log(data); // Debug log

            // Handle different possible response structures
            if (data.data) {
                set({ products: data.data });
            } else if (Array.isArray(data)) {
                set({ products: data });
            } else {
                set({ products: [] });
            }
        } catch (error) {
            console.error("Error fetching products:", error);
            set({ products: [] });
        }
    },
    deleteProduct: async (pid) => {
        try {
            const res = await fetch(`/api/products/${pid}`, {
                method: 'DELETE',
            });
            const data = await res.json();
            if (!res.ok) {
                return { success: false, message: data.message || "Failed to delete product" };
            }

            // Update state to remove the deleted product
            set((state) => ({
                products: state.products.filter(product => product._id !== pid)
            }));

            return { success: true, message: data.message || "Product deleted successfully" };
        } catch (error) {
            console.error("Delete error:", error);
            return { success: false, message: error.message || "Failed to delete product" };
        }
    },
    updateProduct: async (pid, updatedProduct) => {
        const res = await fetch(`/api/products/${pid}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedProduct)
        });
        const data = await res.json();

        if (!res.ok) {
            return { success: false, message: data.message || "Failed to update product" };
        }

        // UPDATE STATE
        set((state) => ({
            products: state.products.map((product) => {
                if (product._id === pid) {
                    // Logic: If the backend sends back the updated object in 'data.data', use it.
                    // Otherwise, assume success and manually merge the changes so the UI updates instantly.
                    return data.data ? data.data : { ...product, ...updatedProduct };
                }
                return product;
            }),
        }));

        return { success: true, message: data.message || "Product updated successfully" };
    },
}));