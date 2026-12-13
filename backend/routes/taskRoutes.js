const express = require('express');
const router = express.Router();

const taskAnalytics = require("../utils/taskAnalytics");
const Task = require('../models/Task');

router.post('/', async (req, res) => {
    try {
        const task = new Task(req.body);

        const savedTask = await task.save();

        res.status(201).json(savedTask);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.get("/", async (req, res) => {

    try {

        const tasks = await Task.find();

        res.json(tasks);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});
router.get("/analytics", async (req, res) => {
    try {
        const tasks = await Task.find();

        const totalTasks = tasks.length;
        const completedTasks = taskAnalytics.countCompleted(tasks);
        const pendingTasks = taskAnalytics.countPending(tasks);
        const completionRate = taskAnalytics.calculateCompletionRate(tasks);
        const productivityInsight = taskAnalytics.generateProductivityInsight(completionRate);

        res.json({
            totalTasks,
            completedTasks,
            pendingTasks,
            completionRate,
            productivityInsight
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedTask);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);
        res.json({ message: "Task deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
module.exports = router;