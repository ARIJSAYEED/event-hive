import { Router } from "express";
import { eventController } from "./event.controller";
import auth from "../../middleware/auth";

const router = Router();

// create-events
router.post("/", auth, eventController.createEvent);

// get-events
router.get("/", eventController.getAllEvent);

export const eventRouter = router;
