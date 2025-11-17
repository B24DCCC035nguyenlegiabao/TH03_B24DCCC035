// src/pages/EditProduct.tsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { useProducts } from "../context/ProductContext";
import type { Product } from "../types/product";

const EditProduct: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, dispatch } = useProducts();
  const productId = Number(id);

  const productToEdit = products.find((p) => p.id === productId);

  if (!productToEdit) {
    return <h2>Sản phẩm không tồn tại!</h2>;
  }

  const handleUpdate = (updatedProductData: Omit<Product, "id">) => {
    const updatedProduct: Product = {
      ...updatedProductData,
      id: productId, // Giữ lại ID cũ
    };

    dispatch({ type: "UPDATE_PRODUCT", payload: updatedProduct });
    alert(`Đã cập nhật sản phẩm: ${updatedProduct.ten}`);
    navigate("/");
  };

  return (
    <ProductForm initialData={productToEdit} onSubmit={handleUpdate} isEdit />
  );
};

export default EditProduct;
