import React, { useState } from "react";
import axios from "axios";

const EditProduct = ({ product, onUpdated }) => {
  const [formData, setFormData] = useState({
    name: product.name,
    description: product.description,
    price: product.price,
    stock: product.stock,
    imageUrl: product.imageUrl
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = JSON.parse(localStorage.getItem("user"))?.token;
      await axios.put(
        `http://localhost:5000/api/products/${product._id}`,
        formData,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      onUpdated();
    } catch (err) {
      console.error("Error updating product", err);
    }
  };

  return (
    <div>
      <h3>Edit Product</h3>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          placeholder="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          className="form-control mb-2"
          placeholder="Description"
          name="description"
          value={formData.description}
          onChange={handleChange}
        />
        <input
          className="form-control mb-2"
          placeholder="Price"
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
        />
        <input
          className="form-control mb-2"
          placeholder="Stock"
          type="number"
          name="stock"
          value={formData.stock}
          onChange={handleChange}
        />
        <input
          className="form-control mb-2"
          placeholder="Image URL"
          name="imageUrl"
          value={formData.imageUrl}
          onChange={handleChange}
        />

        {formData.imageUrl && (
          <div className="mb-3">
            <img
              src={formData.imageUrl}
              alt="Preview"
              style={{ height: "150px", objectFit: "cover" }}
            />
          </div>
        )}

        <button className="btn btn-primary" type="submit">
          Update
        </button>
      </form>
    </div>
  );
};

export default EditProduct;
