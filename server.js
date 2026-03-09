import './config/instrument.js'; // MUST BE LINE 1
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/db.js';
import * as Sentry from "@sentry/node";
import { clerkWebhooks } from './controllers/webhooks.js';

// Initialize Express
const app = express();

// Connect to Database
await connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Main Test Route
app.get('/', (req, res) => {
    res.send("API Working");
});

// Route for Clerk Webhooks - This matches your Clerk Dashboard setup
app.post('/api/webhooks', clerkWebhooks)

// Sentry error handler (Must be after routes)
Sentry.setupExpressErrorHandler(app);

// Port Configuration
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});