import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { userRouter } from "./module/users/user.route";
import "dotenv/config";
import { authRouter } from "./module/auth/auth.route";
import logger from "./middleware/logger";
import { eventRouter } from "./module/events/event.route";
import { bookingRouter } from "./module/bookings/booking.route";

const app: Application = express();

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// custom-middlewares
app.use(logger);

// auth-routes
app.use("/api/v1/auth", authRouter);

// user-routes
app.use("/api/v1/users", userRouter);

// event-routes
app.use("/api/v1/events", eventRouter);

// booking-routes
app.use("/api/v1/bookings", bookingRouter);

app.get("/", (req: Request, res: Response) => {
  // console.log("from root", res);
  res.status(200).json({
    success: true,
    message: "Let's begin with the assignment!",
  });
});

export default app;
