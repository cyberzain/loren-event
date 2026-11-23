import mongoose from 'mongoose';

const AdminSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  name: { type: String, default: 'Sarah' },
  role: { type: String, default: 'superadmin' },
  resetToken: { type: String, default: null },
  resetExpires: { type: Date, default: null },
  createdAt: { type: Date, default: Date.now },
  lastLogin: { type: Date, default: null }
});

export const AdminModel = mongoose.models.Admin || mongoose.model('Admin', AdminSchema);
