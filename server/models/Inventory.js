const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  _id: { type: Number, required: true },
  product_id: { type: Number, ref: 'Product', required: true },
  quantity: { type: Number, required: true, default: 0 },
  minimum_stock: { type: Number, required: true, default: 50 },
  location: { type: String },
  last_updated: { type: Date, default: Date.now }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

module.exports = mongoose.model('Inventory', inventorySchema);
