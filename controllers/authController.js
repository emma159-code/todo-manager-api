import { registerUser, loginUser } from "../services/authService.js";

// USER REGISTRATION
export const register = async (req, res, next) => {
    try {
        const user = await registerUser(req.body);

        res.status(201).json({
            message: "User registered successfully",
            user
        });

    } catch (error) {
        next(error);
    }
};


// USER LOGIN
export const login = async (req, res, next) => {
    try {
        const result = await loginUser(req.body);

        res.status(200).json({
            message: "Login successful",
            ...result
        });

    } catch (error) {
        next(error);
    }
};