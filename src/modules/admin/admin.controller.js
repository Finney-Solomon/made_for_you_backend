import { asyncHandler } from '../../common/utils/asyncHandler.js';
import User from '../../models/User.js';
import Store from '../../models/Store.js';
import Product from '../../models/Product.js';
import Order from '../../models/Order.js';
import CustomRequest from '../../models/CustomRequest.js';

export const adminOverviewController = asyncHandler(async (_req, res) => {
  const [totalUsers, totalStores, totalProducts, totalOrders, totalRequests, revenue, topStores] = await Promise.all([
    User.countDocuments(),
    Store.countDocuments(),
    Product.countDocuments(),
    Order.countDocuments(),
    CustomRequest.countDocuments(),
    Order.aggregate([{ $group: { _id: null, total: { $sum: '$totalAmount' } } }]),
    Store.find().sort({ totalSales: -1 }).limit(5)
  ]);

  res.json({
    success: true,
    data: {
      totalUsers,
      totalStores,
      totalProducts,
      totalOrders,
      totalRequests,
      totalRevenue: revenue[0]?.total || 0,
      topStores
    }
  });
});

export const adminListUsersController = asyncHandler(async (_req, res) => {
  const users = await User.find().select('-passwordHash').sort({ createdAt: -1 }).limit(100);
  res.json({ success: true, data: { items: users } });
});

export const adminListStoresController = asyncHandler(async (_req, res) => {
  const stores = await Store.find().sort({ createdAt: -1 }).limit(100);
  res.json({ success: true, data: { items: stores } });
});

export const adminApproveStoreController = asyncHandler(async (req, res) => {
  const store = await Store.findByIdAndUpdate(req.params.id, { status: 'active' }, { new: true });
  if (!store) {
    const error = new Error('Store not found');
    error.statusCode = 404;
    throw error;
  }

  await User.findByIdAndUpdate(store.ownerId, {
    $addToSet: { roles: 'creator' },
    'creatorProfile.approvalStatus': 'approved'
  });

  res.json({ success: true, message: 'Store approved', data: { store } });
});

export const adminRejectStoreController = asyncHandler(async (req, res) => {
  const store = await Store.findByIdAndUpdate(req.params.id, { status: 'rejected' }, { new: true });
  if (!store) {
    const error = new Error('Store not found');
    error.statusCode = 404;
    throw error;
  }

  await User.findByIdAndUpdate(store.ownerId, { 'creatorProfile.approvalStatus': 'rejected' });
  res.json({ success: true, message: 'Store rejected', data: { store } });
});
