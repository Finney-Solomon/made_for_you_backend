import { asyncHandler } from '../../common/utils/asyncHandler.js';
import Product from '../../models/Product.js';
import Store from '../../models/Store.js';
import { getPagination } from '../../common/utils/pagination.js';

const slugify = (value) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');

export const createProductController = asyncHandler(async (req, res) => {
  const body = req.validated.body;
  const store = await Store.findOne({ _id: body.storeId, ownerId: req.user._id });
  if (!store) {
    const error = new Error('Store not found or not owned by user');
    error.statusCode = 404;
    throw error;
  }

  const product = await Product.create({
    ...body,
    creatorId: req.user._id,
    slug: slugify(body.title)
  });

  res.status(201).json({ success: true, message: 'Product created', data: { product } });
});

export const listProductsController = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const filter = {};
  if (req.query.storeId) filter.storeId = req.query.storeId;
  if (req.query.category) filter.category = req.query.category;
  if (req.query.status) filter.status = req.query.status;
  if (req.query.q) filter.$text = { $search: req.query.q };

  const [items, total] = await Promise.all([
    Product.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Product.countDocuments(filter)
  ]);

  res.json({ success: true, data: { items }, meta: { page, limit, total } });
});

export const getProductController = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }
  res.json({ success: true, data: { product } });
});

export const updateProductController = asyncHandler(async (req, res) => {
  const product = await Product.findOneAndUpdate(
    { _id: req.params.id, creatorId: req.user._id },
    req.validated.body,
    { new: true }
  );
  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }
  res.json({ success: true, message: 'Product updated', data: { product } });
});

export const deleteProductController = asyncHandler(async (req, res) => {
  const product = await Product.findOneAndDelete({ _id: req.params.id, creatorId: req.user._id });
  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }
  res.json({ success: true, message: 'Product deleted' });
});
