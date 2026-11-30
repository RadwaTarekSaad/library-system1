
import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import { errorHandler } from "../shared/middlewares/error-handler.js";
import { connectDatabase } from "../shared/database/client.js";
import { connectionRedis } from "../shared/redis/redis-client.js";

// ==================== Users Imports ====================

import { DrizzleUserRepository } from "../modules/users/infrastructure/persistence/repositories/drizzle-user.repository.js";

import { RegisterUserUseCase } from "../modules/users/application/use-cases/commands/register-user/register-user.use-case.js";
import { VerifyEmailUseCase } from "../modules/users/application/use-cases/commands/verify-email.use-case.js";

import { UsersController } from "../modules/users/presentation/http/users.controller.js";
import { createUsersRoutes } from "../modules/users/presentation/http/users.routes.js";

import { RedisVerificationCodeStore } from "../modules/users/infrastructure/cache/redis-verification-code.store.js";
import { BcryptPasswordHasher } from "../shared/security/bcrypt-password-hasher.js";
import { NodemailerEmailSender } from "../shared/email/nodemailer-email-sender.js";

// ==================== Catalog Imports ====================

import { DrizzleBookRepository } from "../modules/catalog/infrastructure/persistence/repositories/drizzle-book.repository.js";
import { DrizzleBookCopyRepository } from "../modules/catalog/infrastructure/persistence/repositories/drizzle-book-copy.repository.js";

import { AddBookHandler } from "../modules/catalog/application/use-cases/commands/add-book/add-book.handler.js";
import { GetBooksHandler } from "../modules/catalog/application/use-cases/queries/get-books/get-books.handler.js";
import { GetBookByIdHandler } from "../modules/catalog/application/use-cases/queries/get-book-by-id/get-book-by-id.handler.js";
import { UpdateBookHandler } from "../modules/catalog/application/use-cases/commands/update-book/update-book.handler.js";

import { CatalogController } from "../modules/catalog/presentation/http/catalog.controller.js";
import { createCatalogRoutes } from "../modules/catalog/presentation/http/catalog.routes.js";

// ==================== Borrowing Imports ====================

import { DrizzleLoanRepository } from "../modules/borrowing/infrastructure/persistence/repositories/drizzle-loan.repository.js";

import { CatalogBookCopyAdapter } from "../modules/borrowing/infrastructure/adapters/catalog-book-copy.adapter.js";
import { UsersBorrowerAdapter } from "../modules/borrowing/infrastructure/adapters/users-borrower.adapter.js";

import { BorrowingPolicy } from "../modules/borrowing/domain/services/borrowing-policy.service.js";

import { BorrowBookUseCase } from "../modules/borrowing/application/use-cases/commands/borrow-book.use-case.js";
import { ReturnBookUseCase } from "../modules/borrowing/application/use-cases/commands/return-book.use-case.js";
import { GetLoanUseCase } from "../modules/borrowing/application/use-cases/queries/get-loan.use-case.js";
import { GetUserLoansUseCase } from "../modules/borrowing/application/use-cases/queries/get-user-loans.use-case.js";

import { BorrowingController } from "../modules/borrowing/presentation/http/borrowing.controller.js";
import { createBorrowingRoutes } from "../modules/borrowing/presentation/http/borrowing.routes.js";

const app = express();
const port = process.env.PORT;

// ==================== Shared Repositories ====================

// نفس UserRepository مستخدم في Users و Borrowing
const userRepository = new DrizzleUserRepository();

// ==================== Users Setup ====================

// Infrastructure Adapters
const passwordHasher = new BcryptPasswordHasher();
const emailSender = new NodemailerEmailSender();
const verificationCodeStore = new RedisVerificationCodeStore();

// Use Cases
const registerUserUseCase = new RegisterUserUseCase(
  userRepository,
  passwordHasher,
  emailSender,
  verificationCodeStore,
);

const verifyEmailUseCase = new VerifyEmailUseCase(
  userRepository,
  verificationCodeStore,
);

// Controller
const usersController = new UsersController(
  registerUserUseCase,
  verifyEmailUseCase,
);

// Routes
const usersRoutes = createUsersRoutes(usersController);

// ==================== Catalog Setup ====================

const bookRepository = new DrizzleBookRepository();

const addBookHandler = new AddBookHandler(bookRepository);
const getBooksHandler = new GetBooksHandler(bookRepository);
const getBookByIdHandler = new GetBookByIdHandler(bookRepository);
const updateBookHandler = new UpdateBookHandler(bookRepository);

const catalogController = new CatalogController(
  addBookHandler,
  getBooksHandler,
  getBookByIdHandler,
  updateBookHandler,
);

const catalogRoutes = createCatalogRoutes(catalogController);

// ==================== Borrowing Setup ====================

// Repositories
const loanRepository = new DrizzleLoanRepository();
const bookCopyRepository = new DrizzleBookCopyRepository();

// Adapters
const catalogBookCopyAdapter = new CatalogBookCopyAdapter(
  bookCopyRepository,
);

const usersBorrowerAdapter = new UsersBorrowerAdapter(userRepository);

// Borrowing Policy
const borrowingPolicy = BorrowingPolicy.create({
  maxActiveLoans: 5,
});

// Use Cases
const borrowBookUseCase = new BorrowBookUseCase(
  loanRepository,
  catalogBookCopyAdapter,
  usersBorrowerAdapter,
  catalogBookCopyAdapter,
  borrowingPolicy,
  14,
);

const returnBookUseCase = new ReturnBookUseCase(
  loanRepository,
  catalogBookCopyAdapter,
);

const getLoanUseCase = new GetLoanUseCase(loanRepository);
const getUserLoansUseCase = new GetUserLoansUseCase(loanRepository);

// Controller
const borrowingController = new BorrowingController(
  borrowBookUseCase,
  returnBookUseCase,
  getLoanUseCase,
  getUserLoansUseCase,
);

// Routes
const borrowingRoutes = createBorrowingRoutes(borrowingController);

// ==================== Server Bootstrap ====================

const bootstrap = async () => {
  app.use(helmet());

  app.use(
    cors({
      origin: process.env.CLIENT_URL,
      credentials: true,
    }),
  );

  app.use(express.json());
  app.use(cookieParser());

  await connectDatabase();
  await connectionRedis();

  // Register Module Routes
  app.use("/api/users", usersRoutes);
  app.use("/api/catalog", catalogRoutes);
  app.use("/api/borrowing", borrowingRoutes);

  // 404 Handler
  app.use("{/*demo}", (req, res) => {
    res.status(404).json({
      message: `the method with ${req.method} and url ${req.originalUrl} is not found`,
    });
  });

  // Global Error Handler
  app.use(errorHandler);

  app.listen(port, () => {
    console.log(`app is running on port ${port}..😊`);
  });
};

export default bootstrap;
