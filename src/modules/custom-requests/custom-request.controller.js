import { asyncHandler } from '../../common/utils/asyncHandler.js';
import CustomRequest from '../../models/CustomRequest.js';
import Store from '../../models/Store.js';

export const createCustomRequestController = asyncHandler(async (req, res) => {
  const store = await Store.findById(req.validated.body.storeId);
  if (!store) {
    const error = new Error('Store not found');
    error.statusCode = 404;
    throw error;
  }

  const request = await CustomRequest.create({
    ...req.validated.body,
    customerId: req.user._id,
    creatorId: store.ownerId
  });

  res.status(201).json({ success: true, message: 'Custom request created', data: { request } });
});

export const listMyCustomRequestsController = asyncHandler(async (req, res) => {
  const requests = await CustomRequest.find({
    $or: [{ customerId: req.user._id }, { creatorId: req.user._id }]
  }).sort({ createdAt: -1 });

  res.json({ success: true, data: { items: requests } });
});

export const quoteCustomRequestController = asyncHandler(async (req, res) => {
  const request = await CustomRequest.findOneAndUpdate(
    { _id: req.params.id, creatorId: req.user._id },
    { ...req.validated.body, status: 'quoted' },
    { new: true }
  );
  if (!request) {
    const error = new Error('Custom request not found');
    error.statusCode = 404;
    throw error;
  }
  res.json({ success: true, message: 'Quote submitted', data: { request } });
});

export const updateCustomRequestStatusController = asyncHandler(async (req, res) => {
  const request = await CustomRequest.findOneAndUpdate(
    { _id: req.params.id, $or: [{ creatorId: req.user._id }, { customerId: req.user._id }] },
    { status: req.validated.body.status },
    { new: true }
  );
  if (!request) {
    const error = new Error('Custom request not found');
    error.statusCode = 404;
    throw error;
  }
  res.json({ success: true, message: 'Status updated', data: { request } });
});
