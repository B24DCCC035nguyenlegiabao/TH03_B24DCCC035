// src/pages/AddProduct.tsx
import React from "react";
import { useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { useProducts } from "../context/ProductContext";
import type { Product } from "../types/product";

const AddProduct: React.FC = () => {
  const { dispatch } = useProducts();
  const navigate = useNavigate();

  const handleAdd = (newProductData: Omit<Product, "id">) => {
    // Dispatch action ADD_PRODUCT
    dispatch({
      type: "ADD_PRODUCT",
      payload: newProductData as Product, // ID sẽ được thêm trong Reducer
    });
    alert(`Đã thêm sản phẩm: ${newProductData.ten}`);
    navigate("/"); // Quay về trang chủ
  };

  return <ProductForm onSubmit={handleAdd} />;
};

export default AddProduct;
