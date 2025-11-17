// src/pages/HomePage.tsx
import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import type { Category } from "../types/product";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import Filter from "../components/Filter";

// --- CONFIG ---
const ITEMS_PER_PAGE = 6;
const ALL_CATEGORIES: Category[] = [
  "Điện tử",
  "Quần áo",
  "Đồ ăn",
  "Sách",
  "Khác",
];

// ----------------

const HomePage: React.FC = () => {
  const { products, dispatch } = useProducts();
  const navigate = useNavigate();

  // 1. State cho Tìm kiếm/Lọc/Phân trang
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState<Category | "Tất cả">(
    "Tất cả"
  );
  const [priceRange, setPriceRange] = useState({ min: 0, max: Infinity });
  const [currentPage, setCurrentPage] = useState(1);

  // 2. Logic Lọc và Tìm kiếm (Sử dụng useMemo để tối ưu)
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Tìm kiếm theo tên (real-time search)
      const matchesSearch = product.ten
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      // Lọc theo danh mục
      const matchesCategory =
        filterCategory === "Tất cả" || product.danhMuc === filterCategory;

      // Lọc theo khoảng giá
      const matchesPrice =
        product.gia >= priceRange.min && product.gia <= priceRange.max;

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [products, searchTerm, filterCategory, priceRange]);

  // 3. Logic Phân trang
  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

  const currentProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredProducts.slice(startIndex, endIndex);
  }, [filteredProducts, currentPage]);

  // 4. Hàm Xóa (Delete)
  const handleDelete = (id: number, name: string) => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa sản phẩm "${name}" không?`)) {
      dispatch({ type: "DELETE_PRODUCT", payload: { id } });

      // Xử lý chuyển trang nếu trang hiện tại không còn sản phẩm nào
      if (currentProducts.length === 1 && currentPage > 1) {
        setCurrentPage((prev) => prev - 1);
      } else if (currentPage > totalPages && totalPages > 0) {
        setCurrentPage(totalPages);
      }
    }
  };

  // 5. Render
  return (
    <div>
      <h1>📚 Danh Sách Sản Phẩm ({totalItems} sản phẩm)</h1>
      <hr />

      {/* Search & Filter Section */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <Filter
          categories={ALL_CATEGORIES}
          filterCategory={filterCategory}
          onCategoryChange={(cat) => {
            setFilterCategory(cat);
            setCurrentPage(1);
          }} // Reset trang
          onPriceChange={(min, max) => {
            setPriceRange({ min, max });
            setCurrentPage(1);
          }} // Reset trang
        />
      </div>

      {/* Product List */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
        }}
      >
        {currentProducts.length > 0 ? (
          currentProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDelete={handleDelete}
              onEdit={() => navigate(`/edit/${product.id}`)}
              onView={() => navigate(`/products/${product.id}`)}
            />
          ))
        ) : (
          <p>Không tìm thấy sản phẩm nào phù hợp.</p>
        )}
      </div>

      <hr />

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalItems={totalItems}
      />
    </div>
  );
};

export default HomePage;

// Placeholder cho các component phụ (cần tạo file riêng)

// components/SearchBar.tsx
// const SearchBar: React.FC<{ searchTerm: string, onSearchChange: (term: string) => void }> = ({ searchTerm, onSearchChange }) => (
//     <input type="text" placeholder="Tìm kiếm theo tên..." value={searchTerm} onChange={(e) => onSearchChange(e.target.value)} />
// );

// components/Filter.tsx (Cần chi tiết hơn cho lọc giá)
// const Filter: React.FC<{ /* props */ }> = ({ /* props */ }) => { /* JSX... */ };

// components/Pagination.tsx
// const Pagination: React.FC<{ currentPage: number, totalPages: number, onPageChange: (page: number) => void, totalItems: number }> = ({ currentPage, totalPages, onPageChange, totalItems }) => { /* JSX... */ };

// components/ProductCard.tsx
// const ProductCard: React.FC<{ product: Product, onDelete: (id: number, name: string) => void, onEdit: () => void, onView: () => void }> = ({ product, onDelete, onEdit, onView }) => { /* JSX... */ };
