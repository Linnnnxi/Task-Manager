//express setup
const express = require('express');
const cors = require('cors');
const path = require('path');

const taskRoutes = require('./routes/taskRoutes'); // Import task routes
const app = express();

//middleware
app.use(cors());
app.use(express.json());

//API routes
app.use("/tasks", taskRoutes); // Use task routes for /tasks endpoint

//Serve the React production build
const frontendPath = path.join(__dirname, "../frontend/dist");
app.use(express.static(frontendPath));

//Serve React for the root URL
app.get('/', (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
});
module.exports = app; // Export the app for testing or further use