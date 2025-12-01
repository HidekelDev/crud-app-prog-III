const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET all products
router.get('/', (req, res) => {
  try {
    const products = Product.getAllProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve products' });
  }
});

// GET product by ID
router.get('/:id', (req, res) => {
  try {
    const product = Product.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve product' });
  }
});

// CREATE product
router.post('/', (req, res) => {
  try {
    const { name, description, price, quantity } = req.body;
    
    // Validation
    if (!name || !description || price === undefined || quantity === undefined) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    if (isNaN(price) || parseFloat(price) < 0) {
      return res.status(400).json({ error: 'Invalid price' });
    }
    
    if (isNaN(quantity) || parseInt(quantity) < 0) {
      return res.status(400).json({ error: 'Invalid quantity' });
    }

    const product = Product.createProduct({ name, description, price, quantity });
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// UPDATE product
router.put('/:id', (req, res) => {
  try {
    const { name, description, price, quantity } = req.body;
    
    // Validation
    if (!name || !description || price === undefined || quantity === undefined) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    if (isNaN(price) || parseFloat(price) < 0) {
      return res.status(400).json({ error: 'Invalid price' });
    }
    
    if (isNaN(quantity) || parseInt(quantity) < 0) {
      return res.status(400).json({ error: 'Invalid quantity' });
    }

    const product = Product.updateProduct(req.params.id, { name, description, price, quantity });
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// DELETE product
router.delete('/:id', (req, res) => {
  try {
    const deleted = Product.deleteProduct(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

module.exports = router;
