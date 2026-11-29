import { Router, type Request, type Response } from "express";

const usersRoutes: Router = Router();
usersRoutes.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Library System API is running",
  });
});
export default usersRoutes;
