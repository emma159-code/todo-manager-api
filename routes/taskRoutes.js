import express from "express";

import {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    patchTask,
    deleteTask
} from "../controllers/taskController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import validateMiddleware from "../middleware/validateMiddleware.js";

import {
    createTaskSchema,
    updateTaskSchema
} from "../validator/taskValidator.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", getAllTasks);
router.get("/:id", getTaskById);

router.post(
    "/",
    validateMiddleware(createTaskSchema),
    createTask
);

router.put(
    "/:id",
    validateMiddleware(updateTaskSchema),
    updateTask
);

router.patch(
    "/:id",
    validateMiddleware(updateTaskSchema),
    patchTask
);

router.delete("/:id", deleteTask);

export default router;