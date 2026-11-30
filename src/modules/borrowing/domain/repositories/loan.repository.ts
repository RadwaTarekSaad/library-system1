
import { Loan } from "../aggregates/loan/loan.entity.js";

export interface LoanRepository {
  save(loan: Loan): Promise<void>;
  findById(id: string): Promise<Loan | null>;
  findActiveByBookCopyId(bookCopyId: string): Promise<Loan | null>;
  findActiveByUserId(userId: string): Promise<Loan[]>;
  findByUserId(userId: string): Promise<Loan[]>;
  findAll(): Promise<Loan[]>;
}
