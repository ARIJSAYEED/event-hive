import { Router } from "express";
import { eventController } from "./event.controller";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../../types";

const router = Router();

// create-events, private route
router.post("/", auth(USER_ROLE.organizer), eventController.createEvent);

// get-all-events
// need to update
router.get("/", eventController.getAllEvent);

// method => single get
router.get("/:id", eventController.getSingleEvent);

// method => update event
router.patch("/:id",auth(USER_ROLE.organizer), eventController.updateEvent);

// method => delete event
router.delete("/:id", auth(USER_ROLE.organizer), eventController.deleteEvent);

export const eventRouter = router;
