import { asyncHandler } from '../../common/utils/asyncHandler.js';
import Store from '../../models/Store.js';
import User from '../../models/User.js';

export const applyCreatorController = asyncHandler(async (req, res) => {
  const { storeName, slug, category, description } = req.validated.body;

  const existingSlug = await Store.findOne({ slug });
  if (existingSlug) {
    const error = new Error('Store slug already exists');
    error.statusCode = 409;
    throw error;
  }

  const store = await Store.create({
    ownerId: req.user._id,
    name: storeName,
    slug,
    category,
    description,
    status: 'pending'
  });

  await User.findByIdAndUpdate(req.user._id, {
    'creatorProfile.isOnboarded': true,
    'creatorProfile.approvalStatus': 'pending'
  });

  res.status(201).json({
    success: true,
    message: 'Creator application submitted',
    data: { store }
  });
});

export const myCreatorApplicationController = asyncHandler(async (req, res) => {
  const store = await Store.findOne({ ownerId: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, data: { store, creatorProfile: req.user.creatorProfile } });
});
