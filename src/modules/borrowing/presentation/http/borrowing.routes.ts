import { Router } from "express";
import type { Router as ExpressRouter } from "express";

import { BorrowingController } from "./borrowing.controller.js";
import { borrowBookSchema } from "./borrowing.schemas.js";
import { validateRequest } from "../../../../shared/middlewares/validate-request.middleware.js";

export const createBorrowingRoutes = (
  borrowingController: BorrowingController,
): ExpressRouter => {
  const router = Router();

  router.post(
    "/loans",
    validateRequest(borrowBookSchema),
    borrowingController.borrowBook,
  );

  router.get("/loans/:id", borrowingController.getLoan);

  router.patch("/loans/:id/return", borrowingController.returnBook);

  router.get("/users/:userId/loans", borrowingController.getUserLoans);

  return router;
};