import { Router } from "express";
import { userController } from "./user.controller";

const router = Router();

// post method
router.post("/", userController.createUser);

// get method => all
router.get("/", userController.getAllUser);


export const userRouter = router;
