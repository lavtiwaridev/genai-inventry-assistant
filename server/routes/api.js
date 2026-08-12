const express = require('express');
const router = express.Router();
require('../db');
const jwt = require('jsonwebtoken');
const mockGemini = require('../mock/mockGemini');

const User = require('../models/User');
const Product = require('../models/Product');
const Inventory = require('../models/Inventory');
const Supplier = require('../models/Supplier');
const Order = require('../models/Order');

const bcrypt = require('bcrypt');

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-do-not-use-in-production';
if (JWT_SECRET === 'fallback-secret-do-not-use-in-production') {
  console.warn('WARNING: No JWT_SECRET found in environment variables. Using unsafe fallback.');
}

// --- Authentication Middleware ---
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Access denied. No token provided.' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token.' });
    req.user = user;
    next();
  });
};

// --- Role Middleware ---
const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'Admin') {
    return res.status(403).json({ error: 'Access denied. Requires Admin role.' });
  }
  next();
};

// --- Helper for CRUD ---
const createCrudRoutes = (Model, adminOnly = false) => {
  const r = express.Router();
  r.use((req, res, next) => {
    console.log("HIT CRUD ROUTE for Model", Model.modelName);
    next();
  });

  const mwAdmin = adminOnly ? requireAdmin : (req, res, next) => next();

  r.get('/', authenticateToken, mwAdmin, async (req, res) => {
    try {
      const docs = await Model.find();
      res.json(docs.map(doc => ({ ...doc.toJSON(), id: doc._id })));
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  r.get('/:id', authenticateToken, mwAdmin, async (req, res) => {
    try {
      const doc = await Model.findById(req.params.id);
      if (!doc) return res.status(404).json({ error: 'Not found' });
      res.json({ ...doc.toJSON(), id: doc._id });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  r.post('/', authenticateToken, requireAdmin, async (req, res) => {
    try {
      // Find max ID to mimic auto-increment (since we used explicit Number IDs)
      const lastDoc = await Model.findOne().sort({ _id: -1 });
      const nextId = lastDoc && lastDoc._id ? lastDoc._id + 1 : 1;

      const newDoc = new Model({ ...req.body, _id: nextId });
      const savedDoc = await newDoc.save();
      res.status(201).json({ ...savedDoc.toJSON(), id: savedDoc._id });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  r.put('/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
      const updatedDoc = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!updatedDoc) return res.status(404).json({ error: 'Not found' });
      res.json({ message: 'Updated successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  r.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
      if (Model.modelName === 'User') {
        const docToDelete = await Model.findById(req.params.id);
        if (docToDelete && docToDelete.role === 'Admin') {
          return res.status(403).json({ error: 'Admin users cannot be deleted, they can only be updated.' });
        }
      }

      const deletedDoc = await Model.findByIdAndDelete(req.params.id);
      if (!deletedDoc) return res.status(404).json({ error: 'Not found' });
      res.json({ message: 'Deleted successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  return r;
};

// --- Mount Routes ---
router.use("/users", createCrudRoutes(User, true));
router.use('/products', createCrudRoutes(Product));
router.use('/inventory', createCrudRoutes(Inventory));
router.use('/suppliers', createCrudRoutes(Supplier));
router.use('/orders', createCrudRoutes(Order));

// --- Auth Route ---
router.post('/auth', async (req, res) => {
  const { userId, password } = req.body;
  try {
    const user = await User.findOne({ user_id: userId });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
    res.json({ token, user: { ...user.toJSON(), id: user._id } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- AI Chat Route ---
const { GoogleGenAI } = require('@google/genai');

router.post('/chat', authenticateToken, async (req, res) => {
  const { question } = req.body;
  if (!question) return res.status(400).json({ error: 'Question is required' });

  if (process.env.AI_MODE?.toLowerCase() !== 'offline' && (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE')) {
    return res.status(500).json({
      error: 'GEMINI_API_KEY is missing or invalid. Please update server/.env with your real Google Gemini API key.'
    });
  }

  try {
    const inventoryDocs = await Inventory.find()
      .select('quantity minimum_stock product_id')
      .populate('product_id', 'name')
      .lean();

    const orderDocs = await Order.find()
      .select('quantity status product_id supplier_id')
      .populate('product_id', 'name')
      .populate('supplier_id', 'name')
      .lean();

    const supplierDocs = await Supplier.find()
      .select('name contact_email phone address')
      .lean();

    const inventoryRows = inventoryDocs.map(i => ({
      product: i.product_id ? i.product_id.name : 'Unknown Product',
      stock: i.quantity,
      minimumStock: i.minimum_stock
    }));

    const orderRows = orderDocs.map(o => ({
      product: o.product_id ? o.product_id.name : 'Unknown Product',
      quantity: o.quantity,
      status: o.status,
      supplier: o.supplier_id ? o.supplier_id.name : 'Unknown Supplier'
    }));

    const supplierRows = supplierDocs.map(s => ({
      name: s.name,
      email: s.contact_email || 'N/A',
      phone: s.phone || 'N/A',
      address: s.address || 'N/A'
    }));

    let inventoryBlock = inventoryRows.map(r => `- ${r.product}: Stock ${r.stock}, Min ${r.minimumStock}`).join('\n');
    let ordersBlock = orderRows.map(r => `- ${r.quantity}x ${r.product} from ${r.supplier} (${r.status})`).join('\n');
    let suppliersBlock = supplierRows.map(r => `- ${r.name} | Email: ${r.email} | Phone: ${r.phone} | Address: ${r.address}`).join('\n');

    const systemPrompt = `You are an expert Gemini Inventory AI Analyst.

Analyze the following business data to provide inventory decision support.
When analyzing risk, consider low stock combined with pending/delayed orders.

RULES:
1. You must not invent data. Use only the provided business data.
2. If information isn't available, reply exactly with: "The required information is not available."
3. Keep responses concise.
4. Give explicit reasoning for your answers in the following format:
   Recommendation: [Your recommendation or answer]
   Reason:
   [Data point 1]
   [Data point 2]

=== INVENTORY STATUS ===
${inventoryBlock}

=== ACTIVE SUPPLY CHAIN ORDERS ===
${ordersBlock}

=== SUPPLIERS ===
${suppliersBlock}`;

    if (process.env.AI_MODE?.toLowerCase() === 'offline') {
      const rawInventory = inventoryDocs.map(i => ({
        ...i,
        product_name: i.product_id ? i.product_id.name : null
      }));
      const rawOrders = orderDocs;
      const rawSuppliers = supplierDocs;

      const context = {
        inventory: rawInventory,
        orders: rawOrders,
        suppliers: rawSuppliers
      };

      const mockResult = await mockGemini.generateResponse(question, context);
      return res.json({ answer: mockResult.response });
    }

    // 3. Call Google Gemini API
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: question,
      config: {
        systemInstruction: systemPrompt
      }
    });

    res.json({ answer: response.text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
