const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const mainRouter = require('./routes');

dotenv.config({quiet: true});
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());


// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/sample';
mongoose.connect(MONGO_URI)
  .then( () =>console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

// ROUTES
app.get('/', (req, res) => res.send('API is running'));
app.use('/api', mainRouter);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});