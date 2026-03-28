import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  storeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Store', required: true, index: true },
  creatorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, index: true },
  slug: { type: String, trim: true, index: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  compareAtPrice: { type: Number, min: 0 },
  images: [{ type: String }],
  stock: { type: Number, default: 0, min: 0 },
  category: { type: String, required: true, index: true },
  tags: [{ type: String }],
  customizationEnabled: { type: Boolean, default: false, index: true },
  isPublished: { type: Boolean, default: true, index: true },
  status: { type: String, enum: ['draft', 'active', 'archived'], default: 'active', index: true }
}, { timestamps: true });

productSchema.index({ title: 'text', description: 'text', tags: 'text' });
productSchema.index({ storeId: 1, status: 1 });
productSchema.index({ category: 1, status: 1 });

export default mongoose.model('Product', productSchema);
