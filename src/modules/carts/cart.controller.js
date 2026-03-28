import { asyncHandler } from '../../common/utils/asyncHandler.js';
import Cart from '../../models/Cart.js';
import Product from '../../models/Product.js';

const recalcTotal = (items) => items.reduce((sum, item) => sum + item.priceSnapshot * item.quantity, 0);

export const getCartController = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ customerId: req.user._id });
  res.json({ success: true, data: { cart } });
});

export const addCartItemController = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.validated.body;
  const product = await Product.findById(productId);
  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }

  let cart = await Cart.findOne({ customerId: req.user._id });
  if (!cart) cart = await Cart.create({ customerId: req.user._id, items: [] });

  const existing = cart.items.find((item) => String(item.productId) === String(product._id));
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.items.push({
      productId: product._id,
      storeId: product.storeId,
      titleSnapshot: product.title,
      imageSnapshot: product.images?.[0] || '',
      priceSnapshot: product.price,
      quantity
    });
  }

  cart.totalAmount = recalcTotal(cart.items);
  await cart.save();

  res.json({ success: true, message: 'Item added to cart', data: { cart } });
});

export const removeCartItemController = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ customerId: req.user._id });
  if (!cart) return res.json({ success: true, message: 'Cart already empty', data: { cart: null } });

  cart.items = cart.items.filter((item) => String(item.productId) !== String(req.params.productId));
  cart.totalAmount = recalcTotal(cart.items);
  await cart.save();

  res.json({ success: true, message: 'Item removed', data: { cart } });
});

export const clearCartController = asyncHandler(async (req, res) => {
  await Cart.findOneAndUpdate({ customerId: req.user._id }, { items: [], totalAmount: 0 }, { new: true, upsert: true });
  res.json({ success: true, message: 'Cart cleared' });
});
