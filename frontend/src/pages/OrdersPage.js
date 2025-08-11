import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const OrdersPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  // Fetch orders for logged-in user
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/orders/my-orders", {
          headers: { Authorization: `Bearer ${user?.token}` }
        });
        setOrders(res.data || []);
      } catch (err) {
        console.error("Error fetching orders", err);
      }
    };
    fetchOrders();
  }, [user]);

  return (
    <div className="container mt-4">
      <h2>My Orders</h2>
      {orders.length === 0 ? (
        <p>You have no orders yet.</p>
      ) : (
        orders.map((order) => (
          <div key={order._id} className="card mb-3">
            <div className="card-header">
              <strong>Order ID:</strong> {order._id} <br />
              <strong>Status:</strong> {order.status}
            </div>
            <ul className="list-group list-group-flush">
              {order.items.map((item) => (
                <li key={item.productId} className="list-group-item">
                  {item.name} - ₹{item.price} x {item.quantity}
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
};

export default OrdersPage;
