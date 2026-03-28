import mongoose from 'mongoose';

const storeSchema = new mongoose.Schema({
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, index: true, trim: true },
  banner: String,
  logo: String,
  description: String,
  socialLinks: {
    instagram: String,
    facebook: String,
    whatsapp: String,
    website: String
  },
  category: { type: String, required: true, index: true },
  status: { type: String, enum: ['pending', 'active', 'rejected', 'suspended'], default: 'pending', index: true },
  ratingAvg: { type: Number, default: 0 },
  totalSales: { type: Number, default: 0 },
  totalOrders: { type: Number, default: 0 }
}, { timestamps: true });

storeSchema.index({ ownerId: 1, status: 1 });
storeSchema.index({ category: 1, status: 1 });

export default mongoose.model('Store', storeSchema);
