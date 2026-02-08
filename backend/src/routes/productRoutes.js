const express = require('express');
const { products } = require('../data');

const router = express.Router();

// GET /products - Get all products
router.get('/', (req, res) => {
  try {
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching products',
      error: error.message,
    });
  }
});

// GET /products/:id - Get single product
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const product = products.find((p) => p.id === parseInt(id));

    if (!product) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching product',
      error: error.message,
    });
  }
});

module.exports = router;
