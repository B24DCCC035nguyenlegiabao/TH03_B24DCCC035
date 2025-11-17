// src/types/product.ts

export interface Product {
  id: number;
  ten: string;
  danhMuc: "Điện tử" | "Quần áo" | "Đồ ăn" | "Sách" | "Khác";
  gia: number;
  soLuong: number;
  moTa: string;
}

export type Category = Product["danhMuc"];
