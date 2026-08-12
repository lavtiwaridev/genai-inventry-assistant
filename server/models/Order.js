const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  _id: { type: Number, required: true },
  supplier_id: { type: Number, ref: 'Supplier', required: true },
  product_id: { type: Number, ref: 'Product', required: true },
  quantity: { type: Number, required: true },
  status: { type: String, default: 'Pending' },
  order_date: { type: Date, default: Date.now }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

module.exports = mongoose.model('Order', orderSchema);
