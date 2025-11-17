// src/context/ProductContext.tsx
import React, { createContext, useReducer, useContext } from "react";
import type { ReactNode } from "react";
import type { Product } from "../types/product";
import { initialProducts } from "../utils/initialData";
import { productReducer } from "./ProductReducer";
import type { ProductAction } from "./ProductReducer";

// Định nghĩa kiểu cho Context
interface ProductContextType {
  products: Product[];
  dispatch: React.Dispatch<ProductAction>;
}

// 1. Khởi tạo Context
const ProductContext = createContext<ProductContextType | undefined>(undefined);

// 2. Tạo Context Provider
export const ProductProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [products, dispatch] = useReducer(productReducer, initialProducts);

  return (
    <ProductContext.Provider value={{ products, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};

// 3. Custom Hook để sử dụng Context
export const useProducts = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error("useProducts must be used within a ProductProvider");
  }
  return context;
};
