import { Router } from "express";
import { userController } from "./user.controller";

const router = Router();

// post method
router.post("/", userController.createUser);

// get method => all
router.get("/", userController.getAllUser);

// put method
router.put("/:id", userController.updateUser);

// delete method
router.delete("/:id", userController.deleteUser);

export const userRouter = router;
