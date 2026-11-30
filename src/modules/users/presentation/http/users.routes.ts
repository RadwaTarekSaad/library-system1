
import { Router } from "express";
import { registerUserSchema } from "../../application/use-cases/commands/register-user/register-user.schema.js";
import { verifyEmailSchema } from "./users.schemas.js";
import type { UsersController } from "./users.controller.js";

export const createUsersRoutes = (
  usersController: UsersController,
): Router => {
  const router = Router();

  router.get("/health", (_req, res) => {
    res.status(200).json({
      success: true,
      message: "Library System API is running",
    });
  });

  router.post(
    "/register",
    (req, res, next) => {
      const result = registerUserSchema.safeParse(req.body);

      if (!result.success) {
        res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: result.error.flatten().fieldErrors,
        });
        return;
      }

      req.body = result.data;
      next();
    },
    usersController.register,
  );

  router.post(
    "/verify-email",
    (req, res, next) => {
      const result = verifyEmailSchema.safeParse(req.body);

      if (!result.success) {
        res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: result.error.flatten().fieldErrors,
        });
        return;
      }

      req.body = result.data;
      next();
    },
    usersController.verifyEmail,
  );

  return router;
};
