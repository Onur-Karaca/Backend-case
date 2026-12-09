import express from "express";

import * as taskController from "../controller/taskController.js";

const router = express.Router();

router.get("/", taskController.getAllTasks);

router.get("/:id", taskController.getTaskById);

router.post("/", taskController.createTask);

router.patch("/:id", taskController.updateTask);

router.delete("/:id", taskController.deleteTask);

router.patch("/:id/complete", taskController.completeTask);

export default router;