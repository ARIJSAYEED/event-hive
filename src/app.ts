import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { userRouter } from "./module/users/user.route";
import "dotenv/config";

const app: Application = express();

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// user-routes
app.use("/api/v1/users", userRouter);

app.get("/", (req: Request, res: Response) => {
  console.log(res);
  res.status(200).json({
    success: true,
    message: "Let's begin with the assignment!",
  });
});

export default app;
