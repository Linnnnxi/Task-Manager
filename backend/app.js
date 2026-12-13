//express setup
const express = require('express');
const cors = require('cors');

const taskRoutes = require('./routes/taskRoutes'); // Import task routes
const app = express();
app.use(cors());
app.use(express.json());
app.use("/tasks", taskRoutes); // Use task routes for /tasks endpoint

app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the Task Manager API' });
});
module.exports = app; // Export the app for testing or further use