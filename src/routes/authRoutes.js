import express from "express";
import { register, login, logout } from "../controllers/authController.js";

// Define the router for the routes
const router = express.Router();

// Setting up routes from the server
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

// Export moduel to use in another .js files
export default router;
