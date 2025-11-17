// src/components/ProductForm.tsx
import React, { useState, useEffect } from "react";
import type { Product, Category } from "../types/product";

interface Props {
  initialData?: Product; // Dữ liệu ban đầu (nếu là chỉnh sửa)
  onSubmit: (product: Omit<Product, "id">) => void;
  isEdit?: boolean;
}

const categories: Category[] = ["Điện tử", "Quần áo", "Đồ ăn", "Sách", "Khác"];

const ProductForm: React.FC<Props> = ({
  initialData,
  onSubmit,
  isEdit = false,
}) => {
  const [product, setProduct] = useState<Omit<Product, "id">>({
    ten: "",
    danhMuc: "Điện tử", // Giá trị mặc định
    gia: 0,
    soLuong: 0,
    moTa: "",
    // Bỏ ID vì nó tự động tạo/được truyền qua initialData
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Product, string>>>(
    {}
  );

  useEffect(() => {
    if (initialData) {
      // Chỉ lấy các trường cần thiết, bỏ ID
      const { ten, danhMuc, gia, soLuong, moTa } = initialData;
      setProduct({ ten, danhMuc, gia, soLuong, moTa });
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    // Chuyển đổi giá trị số
    const newValue =
      name === "gia" || name === "soLuong" ? parseFloat(value) || 0 : value;

    setProduct((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    // Xóa lỗi khi người dùng đang nhập
    if (errors[name as keyof Product]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = () => {
    const newErrors: Partial<Record<keyof Product, string>> = {};

    // 1. Tên sản phẩm
    if (!product.ten || product.ten.trim().length < 3) {
      newErrors.ten = "Tên sản phẩm là bắt buộc và tối thiểu 3 ký tự.";
    }

    // 2. Danh mục
    if (!product.danhMuc) {
      newErrors.danhMuc = "Danh mục là bắt buộc.";
    }

    // 3. Giá
    if (product.gia <= 0) {
      newErrors.gia = "Giá phải là số dương.";
    }

    // 4. Số lượng
    if (product.soLuong <= 0 || !Number.isInteger(product.soLuong)) {
      newErrors.soLuong = "Số lượng phải là số nguyên dương.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(product);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "grid",
        gap: "10px",
        maxWidth: "400px",
        margin: "0 auto",
      }}
    >
      <h2>{isEdit ? "Chỉnh Sửa Sản Phẩm" : "Thêm Sản Phẩm Mới"}</h2>

      <div>
        <label>Tên Sản Phẩm:</label>
        <input
          type="text"
          name="ten"
          value={product.ten}
          onChange={handleChange}
        />
        {errors.ten && <p style={{ color: "red" }}>{errors.ten}</p>}
      </div>

      <div>
        <label>Danh Mục:</label>
        <select name="danhMuc" value={product.danhMuc} onChange={handleChange}>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.danhMuc && <p style={{ color: "red" }}>{errors.danhMuc}</p>}
      </div>

      <div>
        <label>Giá (VND):</label>
        <input
          type="number"
          name="gia"
          value={product.gia}
          onChange={handleChange}
        />
        {errors.gia && <p style={{ color: "red" }}>{errors.gia}</p>}
      </div>

      <div>
        <label>Số Lượng:</label>
        <input
          type="number"
          name="soLuong"
          value={product.soLuong}
          onChange={handleChange}
        />
        {errors.soLuong && <p style={{ color: "red" }}>{errors.soLuong}</p>}
      </div>

      <div>
        <label>Mô Tả:</label>
        <textarea name="moTa" value={product.moTa} onChange={handleChange} />
      </div>

      <button type="submit">{isEdit ? "Cập Nhật" : "Thêm Mới"}</button>
    </form>
  );
};

export default ProductForm;
