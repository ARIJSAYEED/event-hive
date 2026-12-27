import { Router } from "express";
import { userController } from "./user.controller";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../../types";

const router = Router();

// post method
// router.post("/", userController.createUser);

// get method => all
// private route
router.get(
  "/",
  auth(USER_ROLE.admin, USER_ROLE.organizer),
  userController.getAllUser,
);

// single get method => all
router.get("/:id", userController.getSingleUser);

// put method
router.put("/:id", userController.updateUser);

// delete method
router.delete("/:id", userController.deleteUser);

export const userRouter = router;
