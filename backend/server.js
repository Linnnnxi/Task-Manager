require("dotenv").config();
const mongoose = require("mongoose"); // Import mongoose for MongoDB connection
const app = require("./app"); // Import the Express app from app.js

const PORT = process.env.PORT || 5000; // Use the PORT from environment variables or default to 5000

// Connect to MongoDB using Mongoose
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected");

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("MongoDB connection error:", err);
    });