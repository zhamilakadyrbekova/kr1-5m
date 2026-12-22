import {create} from "zustand";

export const useZustandStore = create((set) => ({
    zustandProducts: [],

    addZustand: (product) => set((state) => {
        if (state.zustandProducts.some((item) => item.id === product.id)) return state;
        return {zustandProducts: [...state.zustandProducts, product]};
    }),

    removeZustand: (id) => set((state) => ({
        zustandProducts: state.zustandProducts.filter((item) => item.id !== id),
    })),
}));