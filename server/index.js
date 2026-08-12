const dotenv = require('dotenv');
dotenv.config();
const fs = require('fs');
const path = require('path');

// Watch .env for changes and reload dynamically without restarting server
fs.watch(path.join(__dirname, '.env'), (eventType) => {
  if (eventType === 'change') {
    console.log('.env file changed, reloading environment variables dynamically...');
    dotenv.config({ override: true });
  }
});
const express = require('express');
const cors = require('cors');
const connectDB = require('./db');
const seedDatabase = require('./seed');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

const apiRoutes = require('./routes/api');

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running' });
});

app.use('/api', apiRoutes);

const startServer = async () => {
  await connectDB();
  
  if (process.env.IS_IN_MEMORY_DB === 'true') {
    console.log('Seeding in-memory database...');
    await seedDatabase();
  }

  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
};

startServer();
