import { asyncHandler } from '../../common/utils/asyncHandler.js';
import Store from '../../models/Store.js';
import { getPagination } from '../../common/utils/pagination.js';

export const listStoresController = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.category) filter.category = req.query.category;

  const [items, total] = await Promise.all([
    Store.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Store.countDocuments(filter)
  ]);

  res.json({ success: true, data: { items }, meta: { page, limit, total } });
});

export const getStoreBySlugController = asyncHandler(async (req, res) => {
  const store = await Store.findOne({ slug: req.params.slug });
  if (!store) {
    const error = new Error('Store not found');
    error.statusCode = 404;
    throw error;
  }
  res.json({ success: true, data: { store } });
});

export const updateMyStoreController = asyncHandler(async (req, res) => {
  const store = await Store.findOneAndUpdate(
    { ownerId: req.user._id },
    req.validated.body,
    { new: true }
  );
  if (!store) {
    const error = new Error('Store not found');
    error.statusCode = 404;
    throw error;
  }
  res.json({ success: true, message: 'Store updated', data: { store } });
});

export const getMyStoreController = asyncHandler(async (req, res) => {
  const store = await Store.findOne({ ownerId: req.user._id });
  res.json({ success: true, data: { store } });
});
