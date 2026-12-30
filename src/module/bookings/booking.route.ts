import { Router } from "express";
import { bookingController } from "./booking.controller";
import { USER_ROLE } from "../../types";
import auth from "../../middleware/auth";

const router = Router();

// book event tickets
router.post(
  "/",
  auth(USER_ROLE.attendee, USER_ROLE.organizer),
  bookingController.createBooking,
);

// get specific users all bookings
router.get(
  "/",
  auth(USER_ROLE.attendee, USER_ROLE.organizer),
  bookingController.getUsersBooking,
);

router.patch(
  "/:id/cancel",
  auth(USER_ROLE.attendee, USER_ROLE.organizer),
  bookingController.cancelBooking,
);

export const bookingRouter = router;
