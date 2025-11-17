// src/pages/NotFound.tsx
import React from "react";
import { Link } from "react-router-dom";

const NotFound: React.FC = () => {
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>404 - Không Tìm Thấy Trang</h1>
      <p>Địa chỉ bạn truy cập không tồn tại.</p>
      <Link to="/">Quay về Trang Chủ</Link>
    </div>
  );
};

export default NotFound;
