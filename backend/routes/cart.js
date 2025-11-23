const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const productList = require('../data/products');

// Get user's cart
router.get('/:userId?', async (req, res) => {
  try {
    const userId = req.params.userId || 'default';
    
    let cart = await Cart.findOne({ userId });
    
    if (!cart) {
      // Return empty array if cart doesn't exist
      return res.json([]);
    }

    // Convert cart items to array format expected by frontend
    const cartItems = cart.items.map(item => ({
      ...item.product,
      count: item.count
    }));

    res.json(cartItems);
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});

// Add item to cart
router.post('/add', async (req, res) => {
  try {
    const { userId = 'default', productId } = req.body;
    
    if (!productId) {
      return res.status(400).json({ error: 'Product ID is required' });
    }

    // Find product
    const product = productList.find(p => p.id === productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Find or create cart
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    // Check if product already exists in cart
    const existingItemIndex = cart.items.findIndex(
      item => item.productId === productId
    );
    
    if (existingItemIndex >= 0) {
      // Increment count if item exists
      cart.items[existingItemIndex].count += 1;
    } else {
      // Add new item
      cart.items.push({
        productId,
        product,
        count: 1
      });
    }

    await cart.save();

    // Return cart items in expected format
    const cartItems = cart.items.map(item => ({
      ...item.product,
      count: item.count
    }));

    res.json({ message: 'Product added to cart', cart: cartItems });
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ error: 'Failed to add product to cart' });
  }
});

// Update cart item quantity
router.put('/update', async (req, res) => {
  try {
    const { userId = 'default', productId, count } = req.body;
    
    if (!productId || count === undefined) {
      return res.status(400).json({ error: 'Product ID and count are required' });
    }

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    const itemIndex = cart.items.findIndex(item => item.productId === productId);
    if (itemIndex === -1) {
      return res.status(404).json({ error: 'Item not found in cart' });
    }

    if (count <= 0) {
      // Remove item if count is 0 or less
      cart.items.splice(itemIndex, 1);
    } else {
      // Update count
      cart.items[itemIndex].count = count;
    }

    await cart.save();

    // Return cart items in expected format
    const cartItems = cart.items.map(item => ({
      ...item.product,
      count: item.count
    }));

    res.json({ message: 'Cart updated', cart: cartItems });
  } catch (error) {
    console.error('Error updating cart:', error);
    res.status(500).json({ error: 'Failed to update cart' });
  }
});

// Remove item from cart
router.delete('/remove/:productId', async (req, res) => {
  try {
    const { userId = 'default' } = req.query;
    const productId = parseInt(req.params.productId);
    
    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }

    cart.items = cart.items.filter(item => item.productId !== productId);
    await cart.save();

    // Return cart items in expected format
    const cartItems = cart.items.map(item => ({
      ...item.product,
      count: item.count
    }));

    res.json({ message: 'Item removed from cart', cart: cartItems });
  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({ error: 'Failed to remove item from cart' });
  }
});

// Clear cart
router.delete('/clear', async (req, res) => {
  try {
    const { userId = 'default' } = req.query;
    
    const cart = await Cart.findOne({ userId });
    if (cart) {
      cart.items = [];
      await cart.save();
    }

    res.json({ message: 'Cart cleared' });
  } catch (error) {
    console.error('Error clearing cart:', error);
    res.status(500).json({ error: 'Failed to clear cart' });
  }
});

module.exports = router;
