// src/components/Filter.tsx
import React, { useState } from "react";
import type { Category } from "../types/product";

interface Props {
  categories: Category[];
  filterCategory: Category | "Tất cả";
  onCategoryChange: (category: Category | "Tất cả") => void;
  onPriceChange: (min: number, max: number) => void;
}

const Filter: React.FC<Props> = ({
  categories,
  filterCategory,
  onCategoryChange,
  onPriceChange,
}) => {
  const [minPrice, setMinPrice] = useState<number | "">("");
  const [maxPrice, setMaxPrice] = useState<number | "">("");

  const handleApplyPriceFilter = () => {
    let min = minPrice === "" || minPrice < 0 ? 0 : minPrice;
    let max = maxPrice === "" || maxPrice < 0 ? Infinity : maxPrice;

    // Nếu người dùng nhập min > max thì hoán đổi cho hợp lý
    if (
      min !== Infinity &&
      max !== Infinity &&
      (min as number) > (max as number)
    ) {
      const tmp = min;
      min = max;
      max = tmp;
    }

    onPriceChange(min as number, max as number);
  };

  const handleReset = () => {
    setMinPrice("");
    setMaxPrice("");
    onPriceChange(0, Infinity);
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "15px",
        alignItems: "center",
        border: "1px solid #eee",
        padding: "10px",
        borderRadius: "5px",
      }}
    >
      {/* Lọc theo Danh mục */}
      <label htmlFor="filter-category-select">Lọc Danh mục:</label>
      <select
        id="filter-category-select"
        value={filterCategory}
        onChange={(e) =>
          onCategoryChange(e.target.value as Category | "Tất cả")
        }
        aria-label="Lọc theo danh mục"
        style={{ padding: "8px", borderRadius: "4px" }}
      >
        <option value="Tất cả">Tất cả</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* Lọc theo Khoảng giá */}
      <label htmlFor="min-price">Lọc Giá:</label>
      <input
        type="number"
        placeholder="Min"
        value={minPrice}
        onChange={(e) =>
          setMinPrice(e.target.value === "" ? "" : Number(e.target.value))
        }
        id="min-price"
        aria-label="Giá tối thiểu"
        style={{ width: "80px", padding: "8px", borderRadius: "4px" }}
      />
      <span>-</span>
      <input
        type="number"
        placeholder="Max"
        value={maxPrice}
        onChange={(e) =>
          setMaxPrice(e.target.value === "" ? "" : Number(e.target.value))
        }
        id="max-price"
        aria-label="Giá tối đa"
        style={{ width: "80px", padding: "8px", borderRadius: "4px" }}
      />
      <button onClick={handleApplyPriceFilter} aria-label="Áp dụng lọc giá">
        Áp dụng
      </button>
      <button
        onClick={handleReset}
        aria-label="Đặt lại bộ lọc"
        style={{ marginLeft: 8 }}
      >
        Đặt lại
      </button>
    </div>
  );
};

export default Filter;
