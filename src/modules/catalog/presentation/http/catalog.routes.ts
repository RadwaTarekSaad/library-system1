import { Router } from "express";
import type { Router as ExpressRouter } from "express";

import { CatalogController } from "./catalog.controller.js";
import { addBookSchema } from "./catalog.schemas.js";
import { validateRequest } from "../../../../shared/middlewares/validate-request.middleware.js";
import { updateBookSchema } from "./catalog.schemas.js";

export const createCatalogRoutes = (
  catalogController: CatalogController,
): ExpressRouter => {
  const router = Router();

  router.post(
    "/books",
    validateRequest(addBookSchema),
    catalogController.addBook,
  );

  router.get("/books", catalogController.getBooks);

  router.get("/books/:id", catalogController.getBookById);

  router.patch(
  "/books/:id",
  validateRequest(updateBookSchema),
  catalogController.updateBook
);

  return router;
};
