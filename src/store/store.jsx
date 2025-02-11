import { create } from "zustand";
import { persist } from "zustand/middleware";
const API_URL = "https://dummyjson.com/products";
// Separate store for products data
export const useProductStore = create((set) => ({
    Products: [],
    limitProducts: [],
    getData: async () => {
        try {
            const res = await fetch(API_URL);
            const data = await res.json();
            // DummyJSON returns { products: [...] }
            set({ Products: data.products });
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    },
    getLimitData: async (limit = 10) => {
        try {
            const res = await fetch(API_URL);
            const data = await res.json();
            // DummyJSON returns { products: [...] }
            set({ limitProducts: data.products.slice(0, limit) });
        } catch (error) {
            console.error("Error fetching limited products:", error);
        }
    },
}));

// Separate store for favorites with persistence
export const useFavoritesStore = create(
    persist(
        (set) => ({
            SelectedFav: [],
            favour: (product) =>
                set((state) => ({
                    SelectedFav: state.SelectedFav.some(fav => fav.title === product.title)
                        ? state.SelectedFav
                        : [...state.SelectedFav, product]
                })),
            removeFavour: (productTitle) =>
                set((state) => ({
                    SelectedFav: state.SelectedFav.filter(fav => fav.title !== productTitle)
                }))
        }),
        {
            name: 'favorites-storage',
        }
    )
);
 
export const useCart = create(
    persist(
        (set) => ({
            SelectedCart: [],
            quantities: {},

            selectProduct: (product) => 
                set((state) => ({
                    SelectedCart: state.SelectedCart.some(item => item.title === product.title)
                        ? state.SelectedCart
                        : [...state.SelectedCart, { ...product, id: crypto.randomUUID() }],
                    quantities: {
                        ...state.quantities,
                        [product.id]: 1
                    }
                })),
            deleteProduct: (productTitle) =>
                set((state) => ({
                    SelectedCart: state.SelectedCart.filter((item) => item.title !== productTitle),
                    quantities: { ...state.quantities }
                })),
            updateQuantity: (id, quantity) => 
                set((state) => ({
                    quantities: {
                        ...state.quantities,
                        [id]: Math.max(1, quantity)
                    }
                })),
        }),
        {
            name: 'Cart-storage'
        }
    )
);

export const useGetProduct = create((set) => ({
    products: [],
    getData: async () => {
        try {
            const res = await fetch(API_URL);
            const data = await res.json();
            // DummyJSON returns { products: [...] }
            set({ products: data.products });
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    }
}));
