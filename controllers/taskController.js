import { prisma } from "../config/db.js";

// GET ALL TASKS
export const getAllTasks = async (req, res, next) => {
    try {
        const tasks = await prisma.task.findMany({
            where: {
                userId: req.user.id
            }
        });

        res.status(200).json(tasks);

    } catch (error) {
        next(error);
    }
};


// GET TASK BY ID
export const getTaskById = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        const task = await prisma.task.findFirst({
            where: {
                id,
                userId: req.user.id
            }
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);

    } catch (error) {
        next(error);
    }
};


// CREATE TASK
export const createTask = async (req, res, next) => {
    try {
        const { title, description, priority } = req.body;

        const newTask = await prisma.task.create({
            data: {
                title,
                description,
                priority,
                userId: req.user.id
            }
        });

        res.status(201).json(newTask);

    } catch (error) {
        next(error);
    }
};


// UPDATE TASK
export const updateTask = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        const existingTask = await prisma.task.findFirst({
            where: {
                id,
                userId: req.user.id
            }
        });

        if (!existingTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        const updatedTask = await prisma.task.update({
            where: { id },
            data: req.body
        });

        res.status(200).json(updatedTask);

    } catch (error) {
        next(error);
    }
};


// PARTIALLY UPDATE TASK
export const patchTask = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        const existingTask = await prisma.task.findFirst({
            where: {
                id,
                userId: req.user.id
            }
        });

        if (!existingTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        const updatedTask = await prisma.task.update({
            where: { id },
            data: req.body
        });

        res.status(200).json(updatedTask);

    } catch (error) {
        next(error);
    }
};


// DELETE TASK
export const deleteTask = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        const existingTask = await prisma.task.findFirst({
            where: {
                id,
                userId: req.user.id
            }
        });

        if (!existingTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        await prisma.task.delete({
            where: { id }
        });

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};