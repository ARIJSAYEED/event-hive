import { Router } from "express";
import { bookingController } from "./booking.controller";

const router = Router();

// router.post("/");

// Method => get all, Protected Route
router.get("/", bookingController.getAllBooking);

// router.get("/");

// router.patch("/");

// router.delete("/");

export const bookingRouter = router;
