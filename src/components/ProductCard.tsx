// src/components/ProductCard.tsx
import React from "react";
import type { Product } from "../types/product";
import { formatCurrency } from "../utils/helpers";

interface Props {
  product: Product;
  onDelete: (id: number, name: string) => void;
  onEdit: () => void;
  onView: () => void;
}

const ProductCard: React.FC<Props> = ({
  product,
  onDelete,
  onEdit,
  onView,
}) => {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "15px",
        borderRadius: "5px",
        boxShadow: "2px 2px 5px rgba(0,0,0,0.1)",
      }}
    >
      <h3>{product.ten}</h3>
      <p>Danh mục: **{product.danhMuc}**</p>
      <p>Giá: **{formatCurrency(product.gia)}**</p>
      <p>Số lượng: **{product.soLuong}**</p>
      <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
        <button onClick={onView}>Chi Tiết</button>
        <button
          onClick={onEdit}
          style={{ backgroundColor: "orange", color: "white" }}
        >
          Sửa
        </button>
        <button
          onClick={() => onDelete(product.id, product.ten)}
          style={{ backgroundColor: "red", color: "white" }}
        >
          Xóa
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
