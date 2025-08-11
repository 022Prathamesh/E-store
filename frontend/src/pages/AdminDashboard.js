import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductList from "./admin/ProductList";
import AddProduct from "./admin/AddProduct";
import EditProduct from "./admin/EditProduct";

const AdminDashboard = () => {
  const [view, setView] = useState("list");
  const [editingProduct, setEditingProduct] = useState(null);
  const navigate = useNavigate();
  const urlParams = new URLSearchParams(window.location.search);
  const tokenFromUrl = urlParams.get("token");
  const token = tokenFromUrl
    console.log("Navigating to cart with token:", token);

  const handleProductAdded = () => setView("list");
  const handleEditClick = (product) => {
    setEditingProduct(product);
    setView("edit");
  };
  const handleProductUpdated = () => {
    setEditingProduct(null);
    setView("list");
  };

  return (
    <div className="container mt-4">
      <h2>Admin Dashboard</h2>
      <div className="mb-3">
        <button className="btn btn-primary me-2" onClick={() => setView("list")}>
          View Products
        </button>
        <button className="btn btn-success me-2" onClick={() => setView("add")}>
          Add Product
        </button>
        <button className="btn btn-warning" onClick={() => navigate(`/admin-orders?token=${token}`)}>
          Manage Orders
        </button>
      </div>

      {view === "list" && <ProductList onEdit={handleEditClick} />}
      {view === "add" && <AddProduct onProductAdded={handleProductAdded} />}
      {view === "edit" && editingProduct && (
        <EditProduct product={editingProduct} onUpdated={handleProductUpdated} />
      )}
    </div>
  );
};

export default AdminDashboard;
