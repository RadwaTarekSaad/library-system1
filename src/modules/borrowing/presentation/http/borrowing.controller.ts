import type { RequestHandler } from "express";

import { BorrowBookUseCase } from "../../application/use-cases/commands/borrow-book.use-case.js";
import { ReturnBookUseCase } from "../../application/use-cases/commands/return-book.use-case.js";
import { GetLoanUseCase } from "../../application/use-cases/queries/get-loan.use-case.js";
import { GetUserLoansUseCase } from "../../application/use-cases/queries/get-user-loans.use-case.js";

export class BorrowingController {
  constructor(
    private readonly borrowBookUseCase: BorrowBookUseCase,
    private readonly returnBookUseCase: ReturnBookUseCase,
    private readonly getLoanUseCase: GetLoanUseCase,
    private readonly getUserLoansUseCase: GetUserLoansUseCase,
  ) {}

  borrowBook: RequestHandler = async (req, res, next) => {
    try {
      const loan = await this.borrowBookUseCase.execute(req.body);

      res.status(201).json({
        message: "Book borrowed successfully",
        data: {
          id: loan.id,
          userId: loan.userId,
          bookCopyId: loan.bookCopyId,
          borrowedAt: loan.period.borrowedAt,
          dueDate: loan.period.dueDate,
          status: loan.status,
          returnedAt: loan.returnedAt,
          createdAt: loan.createdAt,
          updatedAt: loan.updatedAt,
        },
      });
    } catch (error) {
      next(error);
    }
  };

  returnBook: RequestHandler = async (req, res, next) => {
    try {
      const loan = await this.returnBookUseCase.execute({
        loanId: req.params.id as string,
      });

      res.status(200).json({
        message: "Book returned successfully",
        data: {
          id: loan.id,
          userId: loan.userId,
          bookCopyId: loan.bookCopyId,
          borrowedAt: loan.period.borrowedAt,
          dueDate: loan.period.dueDate,
          status: loan.status,
          returnedAt: loan.returnedAt,
          createdAt: loan.createdAt,
          updatedAt: loan.updatedAt,
        },
      });
    } catch (error) {
      next(error);
    }
  };

  getLoan: RequestHandler = async (req, res, next) => {
    try {
      const loan = await this.getLoanUseCase.execute(
        req.params.id as string,
      );

      res.status(200).json({
        message: "Loan retrieved successfully",
        data: {
          id: loan.id,
          userId: loan.userId,
          bookCopyId: loan.bookCopyId,
          borrowedAt: loan.period.borrowedAt,
          dueDate: loan.period.dueDate,
          status: loan.status,
          returnedAt: loan.returnedAt,
          createdAt: loan.createdAt,
          updatedAt: loan.updatedAt,
        },
      });
    } catch (error) {
      next(error);
    }
  };

  getUserLoans: RequestHandler = async (req, res, next) => {
    try {
      const loans = await this.getUserLoansUseCase.execute(
        req.params.userId as string,
      );

      res.status(200).json({
        message: "User loans retrieved successfully",
        data: loans.map((loan) => ({
          id: loan.id,
          userId: loan.userId,
          bookCopyId: loan.bookCopyId,
          borrowedAt: loan.period.borrowedAt,
          dueDate: loan.period.dueDate,
          status: loan.status,
          returnedAt: loan.returnedAt,
          createdAt: loan.createdAt,
          updatedAt: loan.updatedAt,
        })),
      });
    } catch (error) {
      next(error);
    }
  };
}