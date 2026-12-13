const taskAnalytics = require('../utils/taskAnalytics');

describe('Task Analytics Library', () => {
    test('should count completed tasks', () => {
        const tasks = [
            { status: 'Completed' },
            { status: 'Completed' },
            { status: 'Pending' },
        ];
        const result = taskAnalytics.countCompleted(tasks);
        expect(result).toBe(2);
    });

    test('should count pending teasks', () => {
        const tasks = [
            { status: 'Pending' },
            { status: 'Pending' },
            { status: 'Completed' },
        ];
        const result = taskAnalytics.countPending(tasks);
        expect(result).toBe(2);
    });

    test("should calculate task completion rate", () => {
        const tasks = [
            { status: 'Completed' },
            { status: 'Completed' },
            { status: 'Pending' },
            { status: 'Pending' },
        ];
        const result = taskAnalytics.calculateCompletionRate(tasks);
        expect(result).toBe(50);
    });

    test("should return 0 for completion rate when there are no tasks", () => {
        const result = taskAnalytics.calculateCompletionRate([]);
        expect(result).toBe(0);
    });

    test("should generate excellent productivity insight for high completion rate", () => {
        const result = taskAnalytics.generateProductivityInsight(90);
        expect(result).toBe("Excellent progress! Keep up the great work.");
    });

    test("should generate good progress insight for medium completion rate", () => {
        const result = taskAnalytics.generateProductivityInsight(65);
        expect(result).toBe("Good progress, but there's room for improvement.");
    });

    test("should generate focus needed insight for low completion rate", () => {
        const result = taskAnalytics.generateProductivityInsight(25);
        expect(result).toBe("You need to focus more on completing your tasks.");
    });
});