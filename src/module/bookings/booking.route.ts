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

// need to fix
// it was = get all, Protected Route => no need
// get specific users bookings
router.get(
  "/",
  auth(USER_ROLE.admin, USER_ROLE.organizer),
  bookingController.getAllBooking,
);

router.patch(
  "/:id/cancel",
  auth(USER_ROLE.attendee, USER_ROLE.organizer),
  bookingController.cancelBooking,
);

export const bookingRouter = router;
