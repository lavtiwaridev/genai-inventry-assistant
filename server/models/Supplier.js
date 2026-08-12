const mongoose = require('mongoose');

const supplierSchema = new mongoose.Schema({
  _id: { type: Number, required: true },
  name: { type: String, required: true },
  contact_email: { type: String },
  phone: { type: String },
  address: { type: String },
  created_at: { type: Date, default: Date.now }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

module.exports = mongoose.model('Supplier', supplierSchema);
