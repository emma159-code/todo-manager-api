import express from "express";

import {
    register,
    login
} from "../controllers/authController.js";

import validateMiddleware from "../middleware/validateMiddleware.js";

import {
    registerSchema,
    loginSchema
} from "../validator/authValidator.js";

const router = express.Router();

router.post(
    "/register",
    validateMiddleware(registerSchema),
    register
);

router.post(
    "/login",
    validateMiddleware(loginSchema),
    login
);

export default router;