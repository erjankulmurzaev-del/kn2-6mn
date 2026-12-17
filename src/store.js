import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useOrdersStore = create(
  persist(
    (set) => ({
      selectedOrders: [],
      addOrder: (order) =>
        set((state) => ({
          selectedOrders: state.selectedOrders.some((item) => item.id === order.id)
            ? state.selectedOrders
            : [...state.selectedOrders, order],
        })),
      removeOrder: (id) =>
        set((state) => ({
          selectedOrders: state.selectedOrders.filter((order) => order.id !== id),
        })),
      clearOrders: () => set({ selectedOrders: [] }),
    }),
    {
      name: "freelance-selected-orders",
    }
  )
);
