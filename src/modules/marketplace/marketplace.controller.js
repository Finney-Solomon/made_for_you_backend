import { asyncHandler } from '../../common/utils/asyncHandler.js';
import Product from '../../models/Product.js';
import Store from '../../models/Store.js';
import { getPagination } from '../../common/utils/pagination.js';

export const featuredController = asyncHandler(async (_req, res) => {
  const [stores, products] = await Promise.all([
    Store.find({ status: 'active' }).sort({ totalOrders: -1 }).limit(6),
    Product.find({ status: 'active', isPublished: true }).sort({ createdAt: -1 }).limit(8)
  ]);
  res.json({ success: true, data: { stores, products } });
});

export const creatorsController = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const [items, total] = await Promise.all([
    Store.find({ status: 'active' }).sort({ totalOrders: -1 }).skip(skip).limit(limit),
    Store.countDocuments({ status: 'active' })
  ]);
  res.json({ success: true, data: { items }, meta: { page, limit, total } });
});

export const productsController = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = { status: 'active', isPublished: true };
  if (req.query.category) filter.category = req.query.category;
  if (req.query.q) filter.$text = { $search: req.query.q };

  const [items, total] = await Promise.all([
    Product.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Product.countDocuments(filter)
  ]);

  res.json({ success: true, data: { items }, meta: { page, limit, total } });
});
