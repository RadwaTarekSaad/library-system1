
import type { RequestHandler } from "express";

import { RegisterUserUseCase } from "../../application/use-cases/commands/register-user/register-user.use-case.js";
import { VerifyEmailUseCase } from "../../application/use-cases/commands/verify-email.use-case.js";

export class UsersController {
  constructor(
    private readonly registerUserUseCase: RegisterUserUseCase,
    private readonly verifyEmailUseCase: VerifyEmailUseCase,
  ) {}

  register: RequestHandler = async (req, res, next) => {
    try {
      const user = await this.registerUserUseCase.execute(req.body);

      res.status(201).json({
        success: true,
        message: "User registered successfully. Please verify your email.",
        data: {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          role: user.role,
          isEmailVerified: user.isEmailVerified,
          createdAt: user.createdAt,
        },
      });
    } catch (error) {
      next(error);
    }
  };

  verifyEmail: RequestHandler = async (req, res, next) => {
    try {
      await this.verifyEmailUseCase.execute(req.body);

      res.status(200).json({
        success: true,
        message: "Email verified successfully",
      });
    } catch (error) {
      next(error);
    }
  };
}
