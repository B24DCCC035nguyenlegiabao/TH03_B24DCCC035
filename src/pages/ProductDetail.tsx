// src/pages/ProductDetail.tsx
import React from "react";

import { useParams, Link } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import { formatCurrency } from "../utils/helpers";

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products } = useProducts();
  const productId = Number(id);

  const product = products.find((p) => p.id === productId);

  if (!product) {
    return <h2>Sản phẩm có ID: {id} không tìm thấy!</h2>;
  }

  // Sử dụng formatCurrency từ utils/helpers.ts

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "20px",
        maxWidth: "600px",
        margin: "20px auto",
      }}
    >
      <h1>Chi Tiết Sản Phẩm: {product.ten}</h1>
      <p>
        <strong>ID:</strong> {product.id}
      </p>
      <p>
        <strong>Danh mục:</strong> {product.danhMuc}
      </p>
      <p>
        <strong>Giá:</strong> {formatCurrency(product.gia)}
      </p>
      <p>
        <strong>Số lượng:</strong> {product.soLuong}
      </p>
      <p>
        <strong>Mô tả:</strong> {product.moTa}
      </p>
      <Link to={`/edit/${product.id}`}>
        <button>Chỉnh Sửa</button>
      </Link>
    </div>
  );
};

export default ProductDetail;
