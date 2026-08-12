const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// Adjust paths depending on where this is run from, typically run from project root: node database/seed.js
const User = require('./models/User');
const Product = require('./models/Product');
const Inventory = require('./models/Inventory');
const Supplier = require('./models/Supplier');
const Order = require('./models/Order');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/gemini_inventory_copilot';

const seedDatabase = async () => {
  try {
    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(MONGODB_URI);
      console.log('MongoDB Connected for Seeding');
    }

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Inventory.deleteMany({});
    await Supplier.deleteMany({});
    await Order.deleteMany({});
    console.log('Cleared existing data.');

    // Seed Users
    const hashedAdminPassword = await bcrypt.hash('password123', 10);
    await User.insertMany([
      { _id: 1, name: 'Lav Admin', user_id: 'lav', email: 'admin@geminicopilot.com', password: hashedAdminPassword, role: 'Admin' }
    ]);

    // Seed Suppliers
    await Supplier.insertMany([
      { _id: 1, name: 'TechParts Inc.', contact_email: 'contact@techparts.com', phone: '123-456-7890', address: '123 Silicon Valley' },
      { _id: 2, name: 'Global Supply Co.', contact_email: 'info@globalsupply.com', phone: '987-654-3210', address: '456 Commerce St' },
      { _id: 3, name: 'FastComponents', contact_email: 'sales@fastcomp.com', phone: '555-123-4567', address: '789 Industry Blvd' },
      { _id: 4, name: 'Reliable Goods', contact_email: 'support@reliablegoods.com', phone: '444-555-6666', address: '101 Market Ave' },
      { _id: 5, name: 'Prime Manufacturing', contact_email: 'hello@primemanuf.com', phone: '333-222-1111', address: '202 Factory Rd' }
    ]);

    // Seed Products
    await Product.insertMany([
      { _id: 1, name: 'Processor X1', sku: 'SKU-1001', category: 'Electronics', price: 199.99, supplier_id: 1 },
      { _id: 2, name: 'Processor X2', sku: 'SKU-1002', category: 'Electronics', price: 249.99, supplier_id: 1 },
      { _id: 3, name: 'Motherboard Z90', sku: 'SKU-1003', category: 'Electronics', price: 149.99, supplier_id: 1 },
      { _id: 4, name: 'RAM 16GB', sku: 'SKU-1004', category: 'Electronics', price: 79.99, supplier_id: 1 },
      { _id: 5, name: 'RAM 32GB', sku: 'SKU-1005', category: 'Electronics', price: 139.99, supplier_id: 1 },
      { _id: 6, name: 'SSD 1TB', sku: 'SKU-1006', category: 'Storage', price: 99.99, supplier_id: 2 },
      { _id: 7, name: 'SSD 2TB', sku: 'SKU-1007', category: 'Storage', price: 189.99, supplier_id: 2 },
      { _id: 8, name: 'HDD 4TB', sku: 'SKU-1008', category: 'Storage', price: 89.99, supplier_id: 2 },
      { _id: 9, name: 'Power Supply 650W', sku: 'SKU-1009', category: 'Components', price: 59.99, supplier_id: 3 },
      { _id: 10, name: 'Power Supply 850W', sku: 'SKU-1010', category: 'Components', price: 109.99, supplier_id: 3 },
      { _id: 11, name: 'Cooling Fan', sku: 'SKU-1011', category: 'Components', price: 19.99, supplier_id: 3 },
      { _id: 12, name: 'Liquid Cooler', sku: 'SKU-1012', category: 'Components', price: 89.99, supplier_id: 3 },
      { _id: 13, name: 'PC Case ATX', sku: 'SKU-1013', category: 'Accessories', price: 69.99, supplier_id: 4 },
      { _id: 14, name: 'PC Case MicroATX', sku: 'SKU-1014', category: 'Accessories', price: 54.99, supplier_id: 4 },
      { _id: 15, name: 'Gaming Mouse', sku: 'SKU-1015', category: 'Peripherals', price: 39.99, supplier_id: 4 },
      { _id: 16, name: 'Mechanical Keyboard', sku: 'SKU-1016', category: 'Peripherals', price: 89.99, supplier_id: 4 },
      { _id: 17, name: 'Monitor 24"', sku: 'SKU-1017', category: 'Displays', price: 149.99, supplier_id: 5 },
      { _id: 18, name: 'Monitor 27"', sku: 'SKU-1018', category: 'Displays', price: 249.99, supplier_id: 5 },
      { _id: 19, name: 'Monitor 32" 4K', sku: 'SKU-1019', category: 'Displays', price: 399.99, supplier_id: 5 },
      { _id: 20, name: 'HDMI Cable 6ft', sku: 'SKU-1020', category: 'Accessories', price: 9.99, supplier_id: 5 }
    ]);

    // Seed Inventory
    await Inventory.insertMany([
      { _id: 1, product_id: 1, quantity: 150, location: 'Warehouse A' },
      { _id: 2, product_id: 2, quantity: 85, location: 'Warehouse A' },
      { _id: 3, product_id: 3, quantity: 40, location: 'Warehouse B' },
      { _id: 4, product_id: 4, quantity: 200, location: 'Warehouse A' },
      { _id: 5, product_id: 5, quantity: 120, location: 'Warehouse A' },
      { _id: 6, product_id: 6, quantity: 300, location: 'Warehouse C' },
      { _id: 7, product_id: 7, quantity: 150, location: 'Warehouse C' },
      { _id: 8, product_id: 8, quantity: 90, location: 'Warehouse B' },
      { _id: 9, product_id: 9, quantity: 60, location: 'Warehouse A' },
      { _id: 10, product_id: 10, quantity: 45, location: 'Warehouse A' },
      { _id: 11, product_id: 11, quantity: 500, location: 'Warehouse B' },
      { _id: 12, product_id: 12, quantity: 75, location: 'Warehouse B' },
      { _id: 13, product_id: 13, quantity: 110, location: 'Warehouse C' },
      { _id: 14, product_id: 14, quantity: 80, location: 'Warehouse C' },
      { _id: 15, product_id: 15, quantity: 250, location: 'Warehouse A' },
      { _id: 16, product_id: 16, quantity: 180, location: 'Warehouse A' },
      { _id: 17, product_id: 17, quantity: 95, location: 'Warehouse B' },
      { _id: 18, product_id: 18, quantity: 65, location: 'Warehouse B' },
      { _id: 19, product_id: 19, quantity: 30, location: 'Warehouse C' },
      { _id: 20, product_id: 20, quantity: 1000, location: 'Warehouse C' }
    ]);

    // Seed Orders
    await Order.insertMany([
      { _id: 1, supplier_id: 1, product_id: 1, quantity: 50, status: 'Delivered' },
      { _id: 2, supplier_id: 1, product_id: 2, quantity: 20, status: 'Pending' },
      { _id: 3, supplier_id: 1, product_id: 3, quantity: 10, status: 'Shipped' },
      { _id: 4, supplier_id: 1, product_id: 4, quantity: 100, status: 'Delivered' },
      { _id: 5, supplier_id: 1, product_id: 5, quantity: 40, status: 'Pending' },
      { _id: 6, supplier_id: 2, product_id: 6, quantity: 150, status: 'Delivered' },
      { _id: 7, supplier_id: 2, product_id: 7, quantity: 50, status: 'Shipped' },
      { _id: 8, supplier_id: 2, product_id: 8, quantity: 30, status: 'Pending' },
      { _id: 9, supplier_id: 3, product_id: 9, quantity: 20, status: 'Delivered' },
      { _id: 10, supplier_id: 3, product_id: 10, quantity: 15, status: 'Pending' },
      { _id: 11, supplier_id: 3, product_id: 11, quantity: 200, status: 'Delivered' },
      { _id: 12, supplier_id: 3, product_id: 12, quantity: 25, status: 'Shipped' },
      { _id: 13, supplier_id: 4, product_id: 13, quantity: 40, status: 'Delivered' },
      { _id: 14, supplier_id: 4, product_id: 14, quantity: 30, status: 'Pending' },
      { _id: 15, supplier_id: 4, product_id: 15, quantity: 100, status: 'Delivered' },
      { _id: 16, supplier_id: 4, product_id: 16, quantity: 60, status: 'Shipped' },
      { _id: 17, supplier_id: 5, product_id: 17, quantity: 35, status: 'Delivered' },
      { _id: 18, supplier_id: 5, product_id: 18, quantity: 25, status: 'Pending' },
      { _id: 19, supplier_id: 5, product_id: 19, quantity: 10, status: 'Shipped' },
      { _id: 20, supplier_id: 5, product_id: 20, quantity: 500, status: 'Delivered' }
    ]);

    console.log('Database Seeded Successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
};

if (require.main === module) {
  seedDatabase().then(() => process.exit(0)).catch(() => process.exit(1));
} else {
  module.exports = seedDatabase;
}
