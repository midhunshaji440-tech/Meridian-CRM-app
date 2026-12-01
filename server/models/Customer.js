import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  company: { type: String, trim: true, maxlength: 100, default: '' },
  phone: { type: String, trim: true, maxlength: 30, default: '' },
  status: { type: String, enum: ['Lead', 'Active', 'Inactive'], default: 'Lead' },
  notes: { type: String, trim: true, maxlength: 1000, default: '' }
}, { timestamps: true });

customerSchema.index({ owner: 1, createdAt: -1 });
export default mongoose.model('Customer', customerSchema);
