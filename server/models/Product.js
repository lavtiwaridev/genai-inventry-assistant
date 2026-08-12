const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  _id: { type: Number, required: true },
  name: { type: String, required: true },
  sku: { type: String, required: true, unique: true },
  category: { type: String },
  price: { type: Number, required: true },
  supplier_id: { type: Number, ref: 'Supplier' },
  created_at: { type: Date, default: Date.now }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

module.exports = mongoose.model('Product', productSchema);
