import { Router, type Request, type Response } from "express";

const router = Router();

router.get("/", (req: Request, res: Response) => {

  const body = req.body;

  console.log(body);
  res.status(200).json({
    success: true,
    message: "User created successfully!",
  });
});

export const userRouter = router;
