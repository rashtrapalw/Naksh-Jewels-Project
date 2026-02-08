const express = require('express');
const { validateCart } = require('../middleware/validateCart');

const router = express.Router();

// In-memory cart storage (for demo purposes)
const cartStore = [];

// POST /cart - Add item to cart
router.post('/', validateCart, (req, res) => {
  try {
    const { productId, quantity } = req.body;

    // Find existing cart item
    const existingItem = cartStore.find((item) => item.productId === productId);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cartStore.push({ productId, quantity });
    }

    res.status(201).json({
      message: 'Item added to cart',
      cart: cartStore,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error adding item to cart',
      error: error.message,
    });
  }
});

// GET /cart - Get all cart items
router.get('/', (req, res) => {
  try {
    res.status(200).json(cartStore);
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching cart',
      error: error.message,
    });
  }
});

// DELETE /cart/:productId - Remove item from cart
router.delete('/:productId', (req, res) => {
  try {
    const { productId } = req.params;
    const index = cartStore.findIndex(
      (item) => item.productId === parseInt(productId)
    );

    if (index === -1) {
      return res.status(404).json({
        message: 'Product not found in cart',
      });
    }

    const removedItem = cartStore.splice(index, 1);

    res.status(200).json({
      message: 'Item removed from cart',
      removedItem: removedItem[0],
      cart: cartStore,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error removing item from cart',
      error: error.message,
    });
  }
});

module.exports = router;
