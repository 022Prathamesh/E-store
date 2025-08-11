import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";

const AdminOrdersPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  // Fetch all orders
  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/orders/admin/orders", {
        headers: { Authorization: `Bearer ${user?.token}` }
      });
      setOrders(res.data || []);
    } catch (err) {
      console.error("Error fetching orders", err);
    }
  };

  // Update order status  
  const updateStatus = async (orderId, status) => {
  try {
    await axios.put(
      `http://localhost:5000/api/orders/admin/orders/${orderId}/status`, // ✅ Added /status
      { status:status },
      { headers: { Authorization: `Bearer ${user?.token}` } }
    );
    fetchOrders();
  } catch (err) {
    console.error("Error updating order status", err);
  }
};


  useEffect(() => {
    fetchOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="container mt-4">
      <h2>All Orders</h2>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => (
          <div key={order._id} className="card mb-3">
            <div className="card-header">
              <strong>Order ID:</strong> {order._id} <br />
              <strong>User:</strong> {order.user?.email} <br />
              <strong>Status:</strong> {order.status}
              <div className="mt-2">
                <select
                  value={order.status}
                  onChange={(e) => updateStatus(order._id, e.target.value)}
                  className="form-select w-auto"
                >
                  <option value="Pending">Pending</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>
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

export default AdminOrdersPage;
