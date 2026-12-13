const request = require('supertest');
const app = require('../app');// Import the Express app for testing

describe('Task API', () => {

    test("POST /tasks should reject a task with missing title", async () => {
        const response = await request(app)
            .post("/tasks")
            .send({
                description: "This is a test task without a title",
                priority: "Medium"
            });

        expect(response.statusCode).toBe(400);
    });

    test("POST /tasks should reject an invalid priority value", async () => {
        const response = await request(app)
            .post("/tasks")
            .send({
                title: "Test Task",
                priority: "InvalidPriority"
            });

        expect(response.statusCode).toBe(400);
    });

    test("POST /tasks should reject an invalid status value", async () => {
        const response = await request(app)
            .post("/tasks")
            .send({
                title: "Test Task",
                status: "InvalidStatus"
            });

        expect(response.statusCode).toBe(400);
    });

});
