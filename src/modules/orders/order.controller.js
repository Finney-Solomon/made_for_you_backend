import { nanoid } from 'nanoid';
import { asyncHandler } from '../../common/utils/asyncHandler.js';
import Cart from '../../models/Cart.js';
import Order from '../../models/Order.js';
import Store from '../../models/Store.js';

export const checkoutController = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ customerId: req.user._id });
  if (!cart || !cart.items.length) {
    const error = new Error('Cart is empty');
    error.statusCode = 400;
    throw error;
  }

  const storeId = cart.items[0].storeId;
  const store = await Store.findById(storeId);
  if (!store) {
    const error = new Error('Store not found');
    error.statusCode = 404;
    throw error;
  }

  const order = await Order.create({
    orderNumber: `MFY-${nanoid(8).toUpperCase()}`,
    customerId: req.user._id,
    storeId,
    creatorId: store.ownerId,
    items: cart.items.map((item) => ({
      productId: item.productId,
      titleSnapshot: item.titleSnapshot,
      imageSnapshot: item.imageSnapshot,
      priceSnapshot: item.priceSnapshot,
      quantity: item.quantity,
      subtotal: item.priceSnapshot * item.quantity
    })),
    totalAmount: cart.totalAmount,
    paymentStatus: 'paid',
    status: 'placed',
    shippingAddress: req.validated.body.shippingAddress
  });

  store.totalOrders += 1;
  store.totalSales += order.totalAmount;
  await store.save();

  cart.items = [];
  cart.totalAmount = 0;
  await cart.save();

  res.status(201).json({ success: true, message: 'Order placed', data: { order } });
});

export const myOrdersController = asyncHandler(async (req, res) => {
  const orders = await Order.find({
    $or: [{ customerId: req.user._id }, { creatorId: req.user._id }]
  }).sort({ createdAt: -1 });

  res.json({ success: true, data: { items: orders } });
});

export const updateOrderStatusController = asyncHandler(async (req, res) => {
  const order = await Order.findOneAndUpdate(
    { _id: req.params.id, creatorId: req.user._id },
    { status: req.validated.body.status },
    { new: true }
  );
  if (!order) {
    const error = new Error('Order not found');
    error.statusCode = 404;
    throw error;
  }
  res.json({ success: true, message: 'Order status updated', data: { order } });
});
