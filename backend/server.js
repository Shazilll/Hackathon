import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic Route for testing
app.get('/', (req, res) => {
    res.send('MediSmart Backend is running!');
});

// Database connection placeholder (uncomment and config .env when ready)
/*
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/medismart')
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));
*/

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
