// src/context/ProductReducer.ts
import type { Product } from "../types/product";

export type ProductAction =
  | { type: "ADD_PRODUCT"; payload: Product }
  | { type: "DELETE_PRODUCT"; payload: { id: number } }
  | { type: "UPDATE_PRODUCT"; payload: Product };

export const productReducer = (
  state: Product[],
  action: ProductAction
): Product[] => {
  switch (action.type) {
    case "ADD_PRODUCT":
      // Gán ID mới bằng cách tìm max ID + 1 (hoặc dùng thư viện uuid)
      const newId =
        state.length > 0 ? Math.max(...state.map((p) => p.id)) + 1 : 1;
      return [...state, { ...action.payload, id: newId }];
    case "DELETE_PRODUCT":
      return state.filter((product) => product.id !== action.payload.id);
    case "UPDATE_PRODUCT":
      return state.map((product) =>
        product.id === action.payload.id ? action.payload : product
      );
    default:
      return state;
  }
};
