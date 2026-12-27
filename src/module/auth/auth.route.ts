import { Router } from "express";
import { authController } from "./auth.controller";

const router = Router();

// post method => login-route
router.post("/signup", authController.signupUser);

// post method => login-route
router.post("/login", authController.loginUser);

// refresh-token

export const authRouter = router;
