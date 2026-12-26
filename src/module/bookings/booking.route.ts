import { Router } from "express";
import { bookingController } from "./booking.controller";
import { USER_ROLE } from "../../types";
import auth from "../../middleware/auth";

const router = Router();

router.post(
  "/",
  auth(USER_ROLE.admin, USER_ROLE.attendee, USER_ROLE.organizer),
  bookingController.createBooking,
);

// Method => get all, Protected Route
router.get(
  "/",
  auth(USER_ROLE.admin, USER_ROLE.organizer),
  bookingController.getAllBooking,
);

// router.get("/");

// router.patch("/");

// router.delete("/");

export const bookingRouter = router;
