// src/App.tsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { ProductProvider } from "./context/ProductContext";
import HomePage from "./pages/HomePage";
import ProductDetail from "./pages/ProductDetail";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import NotFound from "./pages/NotFound";

const App: React.FC = () => {
  return (
    <ProductProvider>
      <Router>
        <div style={{ padding: "20px" }}>
          <nav>
            <Link to="/" style={{ marginRight: "15px" }}>
              🏠 Trang Chủ
            </Link>
            <Link to="/add">➕ Thêm Sản Phẩm</Link>
          </nav>
          <hr />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/add" element={<AddProduct />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/edit/:id" element={<EditProduct />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </Router>
    </ProductProvider>
  );
};

export default App;
