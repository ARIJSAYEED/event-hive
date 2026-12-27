import { Router } from "express";
import { eventController } from "./event.controller";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../../types";

const router = Router();

// get-all-events
router.get("/", eventController.getAllEvent);

// method => single get
router.get("/:id", eventController.getSingleEvent);

// create-events, private route
router.post("/", auth(USER_ROLE.organizer), eventController.createEvent);

router.delete("/:id", auth(USER_ROLE.organizer), eventController.deleteEvent);

export const eventRouter = router;
