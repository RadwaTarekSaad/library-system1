
import { Loan } from "../../../domain/aggregates/loan/loan.entity.js";
import { LoanPeriod } from "../../../domain/aggregates/loan/loan-period.vo.js";
import type { LoanStatus } from "../../../domain/aggregates/loan/loan-status.js";

import { loans } from "../schemas/loans.schema.js";

type LoanRecord = typeof loans.$inferSelect;

export class LoanMapper {
  static toDomain(record: LoanRecord): Loan {
    return Loan.create({
      id: record.id,
      userId: record.userId,
      bookCopyId: record.bookCopyId,

      period: LoanPeriod.create({
        borrowedAt: record.borrowedAt,
        dueDate: record.dueDate,
      }),

      status: record.status as LoanStatus,
      returnedAt: record.returnedAt,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    });
  }

  static toPersistence(loan: Loan) {
    return {
      id: loan.id,
      userId: loan.userId,
      bookCopyId: loan.bookCopyId,
      borrowedAt: loan.period.borrowedAt,
      dueDate: loan.period.dueDate,
      status: loan.status,
      returnedAt: loan.returnedAt,
      createdAt: loan.createdAt,
      updatedAt: loan.updatedAt,
    };
  }
}
