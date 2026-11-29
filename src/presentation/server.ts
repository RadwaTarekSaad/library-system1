import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { errorHandler } from "../shared/middlewares/error-handler.js";
import { connectDatabase } from "../shared/database/client.js";
import { connectionRedis } from "../shared/redis/redis-client.js";
import usersRoutes from "../modules/users/presentation/http/users.routes.js";
import { DrizzleBookRepository } from "../modules/catalog/infrastructure/persistence/repositories/drizzle-book.repository.js";

import { AddBookHandler } from "../modules/catalog/application/use-cases/commands/add-book/add-book.handler.js";

import { CatalogController } from "../modules/catalog/presentation/http/catalog.controller.js";

import { createCatalogRoutes } from "../modules/catalog/presentation/http/catalog.routes.js";
import { GetBooksHandler } from "../modules/catalog/application/use-cases/queries/get-books/get-books.handler.js";
import { GetBookByIdHandler } from "../modules/catalog/application/use-cases/queries/get-book-by-id/get-book-by-id.handler.js";
import { UpdateBookHandler } from "../modules/catalog/application/use-cases/commands/update-book/update-book.handler.js";
const app = express();
const port = process.env.PORT;
const bookRepository = new DrizzleBookRepository();

const addBookHandler = new AddBookHandler(bookRepository);

const getBooksHandler = new GetBooksHandler(bookRepository);
const getBookByIdHandler = new GetBookByIdHandler(bookRepository);
const updateBookHandler = new UpdateBookHandler(bookRepository);

const catalogController = new CatalogController(
  addBookHandler,
  getBooksHandler,
  getBookByIdHandler,
   updateBookHandler
);

const catalogRoutes = createCatalogRoutes(catalogController);

const bootstrap = async () => {
  // Security
  app.use(helmet());

  // CORS
  app.use(
    cors({
      origin: process.env.CLIENT_URL,
      credentials: true,
    }),
  );

  // Request parsers
  app.use(express.json());
  // app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());
  await connectDatabase();
  await connectionRedis();

  // Health check
  // Future module routes will be registered here
  app.use("/api/users", usersRoutes);
  // app.use("/api/books", catalogRoutes);
  // app.use("/api/loans", borrowingRoutes);

  app.use("/api/catalog", catalogRoutes);

  // Global error handler (must be last)
  app.use("{/*demo}", (req, res, next) => {
    res.status(404).json({
      message: `the method with ${req.method} and url ${req.originalUrl} is not found`,
    });
  });
  app.use(errorHandler);

  app.listen(port, () => {
    console.log(`app is running on port ${port}..😊`);
  });
};
export default bootstrap;
