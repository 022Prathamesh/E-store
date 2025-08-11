import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";

const UserDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [products, setProducts] = useState([]);

  const urlParams = new URLSearchParams(location.search);
  const tokenFromUrl = urlParams.get("token");
  const token = tokenFromUrl

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching products", err);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = async (product) => {
    try {
      await axios.post(
        "http://localhost:5000/api/cart/add",
        { productId: product._id, name: product.name, price: product.price, quantity: 1 },
          { headers: { Authorization: `Bearer ${user?.token}` } }
      );
      alert("Added to cart!");
    } catch (err) {
      console.error("Error adding to cart", err);
    }
  };

  const handleCartNav = () => {
    const urlParams = new URLSearchParams(location.search);
  const tokenFromUrl = urlParams.get("token");
  const token = tokenFromUrl || user?.token;
    console.log("Navigating to cart with token:", token);
    navigate(`/cart?token=${encodeURIComponent(token)}`);
  };

  const handleOrderNav = () => {
    const urlParams = new URLSearchParams(location.search);
  const tokenFromUrl = urlParams.get("token");
  const token = tokenFromUrl || user?.token;
    console.log("Navigating to orders with token:", token);
    navigate(`/orders?token=${encodeURIComponent(token)}`);
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Welcome, {user?.email}</h2>
        <div>
          <button className="btn btn-outline-primary me-2" onClick={handleCartNav}>
            Cart
          </button>
          <button className="btn btn-outline-success" onClick={handleOrderNav}>
            My Orders
          </button>
        </div>
      </div>

      <div className="row">
        {products.map((product) => (
          <div className="col-md-3 mb-4" key={product._id}>
            <div className="card h-100">
              <img src={product.imageUrl} className="card-img-top" alt={product.name} />
              <div className="card-body">
                <h5>{product.name}</h5>
                <p>₹{product.price}</p>
                <button className="btn btn-success w-100" onClick={() => handleAddToCart(product)}>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserDashboard;
