function countCompleted(tasks) {
    return tasks.filter(task => task.status === 'Completed').length;
}

function countPending(tasks) {
    return tasks.filter(task => task.status === 'Pending').length;
}

function calculateCompletionRate(tasks) {
    if (tasks.length === 0) {
        return 0; // Avoid division by zero
    }
    const completedTasks = countCompleted(tasks);
    return (completedTasks / tasks.length) * 100;

}

function generateProductivityInsight(completionRate) {
    if (completionRate >= 80) {
        return "Excellent progress! Keep up the great work.";
    }
    if (completionRate >= 50) {
        return "Good progress, but there's room for improvement.";
    }
    return "You need to focus more on completing your tasks.";
}

module.exports = { countCompleted, countPending, calculateCompletionRate, generateProductivityInsight };
