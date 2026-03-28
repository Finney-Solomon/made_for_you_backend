import mongoose from 'mongoose';

const customRequestSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  storeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Store', required: true, index: true },
  creatorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  personalizationText: String,
  budget: { type: Number, min: 0 },
  expectedDate: Date,
  referenceImage: String,
  quotedPrice: Number,
  quoteNotes: String,
  status: {
    type: String,
    enum: ['new', 'quoted', 'accepted', 'in_progress', 'completed', 'rejected'],
    default: 'new',
    index: true
  }
}, { timestamps: true });

customRequestSchema.index({ customerId: 1, status: 1 });
customRequestSchema.index({ storeId: 1, status: 1 });

export default mongoose.model('CustomRequest', customRequestSchema);
