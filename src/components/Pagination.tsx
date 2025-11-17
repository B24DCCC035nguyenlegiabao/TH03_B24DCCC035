// src/components/Pagination.tsx
import React from "react";

interface Props {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems: number;
}

const Pagination: React.FC<Props> = ({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
}) => {
  if (totalPages <= 1) return null;

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
        margin: "20px 0",
      }}
    >
      {/* Thông tin tổng quát */}
      <span style={{ marginRight: "15px" }}>
        Tổng: **{totalItems}** sản phẩm | Trang **{currentPage}** / **
        {totalPages}**
      </span>

      {/* Nút Previous */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        &larr; Previous
      </button>

      {/* Số trang */}
      {pageNumbers.map((number) => (
        <button
          key={number}
          onClick={() => onPageChange(number)}
          style={{
            fontWeight: number === currentPage ? "bold" : "normal",
            backgroundColor: number === currentPage ? "#007bff" : "white",
            color: number === currentPage ? "white" : "black",
            border: "1px solid #ccc",
          }}
        >
          {number}
        </button>
      ))}

      {/* Nút Next */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next &rarr;
      </button>
    </div>
  );
};

export default Pagination;
