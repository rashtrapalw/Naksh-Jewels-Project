// Validation middleware for cart
const validateCart = (req, res, next) => {
  try {
    const { productId, quantity } = req.body;

    // Check if productId exists
    if (!productId) {
      return res.status(400).json({
        message: 'Product ID is required',
      });
    }

    // Check if quantity exists
    if (quantity === undefined || quantity === null) {
      return res.status(400).json({
        message: 'Quantity is required',
      });
    }

    // Check if quantity is a number
    if (typeof quantity !== 'number') {
      return res.status(400).json({
        message: 'Quantity must be a number',
      });
    }

    // Check if quantity is positive
    if (quantity <= 0) {
      return res.status(400).json({
        message: 'Quantity must be greater than 0',
      });
    }

    // Check if productId is a number
    if (typeof productId !== 'number') {
      return res.status(400).json({
        message: 'Product ID must be a number',
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      message: 'Error validating cart data',
    });
  }
};

module.exports = { validateCart };
