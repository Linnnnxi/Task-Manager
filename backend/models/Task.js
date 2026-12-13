const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Task title is required"],
        trim: true,
        minlength: [2, "Task title must be at least 2 characters long"],
        maxlength: [100, "Task title must be at most 100 characters long"]
    },
    description: {
        type: String,
        trim: true,
        maxlength: [500, "Task description must be at most 500 characters long"]
    },
    status: {
        type: String,
        enum: {
            values: ['Pending', 'Completed'],
            message: "Invalid task status"
        },
        default: 'Pending'
    },
    priority: {
        type: String,
        enum: {
            values: ['Low', 'Medium', 'High'],
            message: "Invalid task priority"
        },
        default: 'Medium'
    },
    dueDate: {
        type: Date
    }
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);