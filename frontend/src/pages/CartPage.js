import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const CartPage = () => {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch cart items
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/cart", {
          headers: { Authorization: `Bearer ${user?.token}` },
        });
        setCart(res.data.items || []);
      } catch (err) {
        console.error("Error fetching cart", err);
      }
    };
    fetchCart();
  }, [user]);

  // Update quantity
  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;
    try {
      await axios.put(
        `http://localhost:5000/api/cart/update/${productId}`,
        { quantity:quantity },
        {
          headers: { Authorization: `Bearer ${user?.token}` },
        }
      );
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId || item.productId._id === productId
            ? { ...item, quantity }
            : item
        )
      );
    } catch (err) {
      console.error("Error updating quantity", err);
    }
  };

  // Remove from cart
  const removeItem = async (productId) => {
    try {
      await axios.post(`http://localhost:5000/api/cart/remove/${productId}`, {},  {
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      setCart((prev) =>
        prev.filter(
          (item) =>
            item.productId !== productId && item.productId._id !== productId
        )
      );
    } catch (err) {
      console.error("Error removing item", err);
    }
  };

  // Place order
  const placeOrder = async () => {
  setLoading(true);
  try {
    const items = cart.map(item => ({
      productId: item.productId._id || item.productId,
      name: item.name,
      price: item.price,
      quantity: item.quantity
    }));

    const totalAmount = cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    await axios.post(
      "http://localhost:5000/api/orders",
      { items, totalAmount }, 
      {
        headers: { Authorization: `Bearer ${user?.token}` },
      }
    );

    setMessage("Order placed successfully!");
    setCart([]);
  } catch (err) {
    console.error("Error placing order", err);
  } finally {
    setLoading(false);
  }
};

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="container mt-4">
      <h2>Your Cart</h2>
      {message && <div className="alert alert-success">{message}</div>}

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {cart.map((item) => {
            const productId = item.productId._id || item.productId;
            return (
              <div
                key={productId}
                className="d-flex justify-content-between align-items-center border p-2 mb-2"
              >
                <div>
                  <strong>{item.name}</strong> - ₹{item.price} x{" "}
                  {item.quantity}
                </div>
                <div>
                  <button
                    className="btn btn-sm btn-secondary me-1"
                    onClick={() =>
                      updateQuantity(productId, item.quantity + 1)
                    }
                  >
                    +
                  </button>
                  <button
                    className="btn btn-sm btn-secondary me-1"
                    onClick={() =>
                      updateQuantity(productId, item.quantity - 1)
                    }
                  >
                    -
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => removeItem(productId)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
          <h4 className="mt-3">Total: ₹{totalPrice}</h4>
          <button
            className="btn btn-success mt-3"
            onClick={placeOrder}
            disabled={loading}
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      )}
    </div>
  );
};

export default CartPage;
