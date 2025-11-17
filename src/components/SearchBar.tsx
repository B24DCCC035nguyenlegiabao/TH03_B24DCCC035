// src/components/SearchBar.tsx
import React from "react";

interface Props {
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

const SearchBar: React.FC<Props> = ({ searchTerm, onSearchChange }) => {
  return (
    <div style={{ flex: 1 }}>
      <input
        type="text"
        placeholder="🔍 Tìm kiếm theo tên sản phẩm..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        style={{
          padding: "8px",
          width: "100%",
          borderRadius: "4px",
          border: "1px solid #ccc",
        }}
      />
    </div>
  );
};

export default SearchBar;
