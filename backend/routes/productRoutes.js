const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

//Public - Get all products
router.get('/', async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});

//Public - Get a single product
router.get('/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

// Admin - Add product
router.post('/', verifyToken, isAdmin, async (req, res) => {
  const { name, description, price, imageUrl, stock } = req.body;

  const product = new Product({ name, description, price, imageUrl, stock });
  await product.save();
  res.status(201).json(product);
});

// Admin - Update product
router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).json({ message: 'Product not found' });
  res.json(updated);
});

// Admin - Delete product
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  const deleted = await Product.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Product not found' });
  res.json({ message: 'Product deleted successfully' });
});

module.exports = router;
