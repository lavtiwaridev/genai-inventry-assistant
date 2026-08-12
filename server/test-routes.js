const express = require('express');
const app = express();
const apiRoutes = require('./routes/api');
app.use('/api', apiRoutes);
app.listen(3002, () => console.log('Test server running'));
