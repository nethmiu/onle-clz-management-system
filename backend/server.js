// Import necessary packages
const express = require('express');           // Framework to create API and handle routing
const mongoose = require('mongoose');         // ODM to connect and work with MongoDB
const cors = require('cors');                 // Middleware to enable Cross-Origin Resource Sharing
const dotenv = require('dotenv');             // Allows loading environment variables from .env file

// Load environment variables from .env file
dotenv.config();

// Initialize express app
const app = express();

// Middleware
app.use(cors());                              // Enable CORS so frontend can access the backend
app.use(express.json());                      // Parse incoming JSON requests


// API Routes go here
// Example: app.use('/api/users', userRoutes);


// Connect to MongoDB using Mongoose
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,                    // Use the new URL parser instead of deprecated one
    useUnifiedTopology: true,                 // Use the new Server Discovery and Monitoring engine
}).then(() => {
    console.log('MongoDB connected');         // Log success message after connecting to DB

    // Start the server and listen on specified port (from .env or default 5000)
    app.listen(process.env.PORT || 5000, () => {
        console.log(`Server running on port ${process.env.PORT}`);  // Log server start
    });
}).catch(err => console.log(err));            // Log any connection error to MongoDB
