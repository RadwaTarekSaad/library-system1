import { Router } from "express";

const usersRoutes=Router();

usersRoutes.get("/health", (req, res,next) => {
  res.status(200).json({
    success: true,
    message: "Library System API is running",
  });
});

export default usersRoutes;