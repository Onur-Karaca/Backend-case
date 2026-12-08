import { test } from "node:test";
import assert from "node:assert/strict";
import * as taskService from "../src/services/taskService.js";

const taskData = {
    title: "Test gorevi",
    description: "Otomatik test",
    priority: "high",
    city: "Istanbul"
};

test("Gecersiz priority reddedilmeli", () => {

    const invalidTask = Object.assign({}, taskData, {
        priority: "abc"
    });

    return taskService.createTask(invalidTask).then((result) => {

        assert.equal(result.error, "Gecersiz priority");
        assert.equal(result.task, undefined);
    });
});

test("Weather API calismadiginda gorev olusturulmali", (t) => {

    t.mock.method(globalThis, "fetch", () => {
        return Promise.reject(new Error("API unavailable"));
    });

    return taskService.createTask(taskData).then((result) => {

        assert.equal(result.task.weather, null);
        assert.equal(result.task.status, "pending");

        const savedTask = taskService.getTaskById(result.task.id);

        assert.equal(savedTask.weather, null);
    });
});

test("Gecersiz filtre reddedilmeli", () => {

    const result = taskService.getAllTasks({
        priority: "abc"
    });

    assert.equal(result.error, "Gecersiz priority");
});