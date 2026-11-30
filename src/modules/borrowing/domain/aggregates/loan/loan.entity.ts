

import { LoanPeriod } from "./loan-period.vo.js";
import type { LoanStatus } from "./loan-status.js";

export interface LoanProps {
  id: string;
  userId: string;
  bookCopyId: string;
  period: LoanPeriod;
  status: LoanStatus;
  returnedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export class Loan {
  private constructor(private readonly props: LoanProps) {}

  static create(props: LoanProps): Loan {
    if (!props.userId.trim()) {
      throw new Error("User ID is required");
    }

    if (!props.bookCopyId.trim()) {
      throw new Error("Book copy ID is required");
    }

    return new Loan({ ...props });
  }

  get id(): string {
    return this.props.id;
  }

  get userId(): string {
    return this.props.userId;
  }

  get bookCopyId(): string {
    return this.props.bookCopyId;
  }

  get period(): LoanPeriod {
    return this.props.period;
  }

  get status(): LoanStatus {
    return this.props.status;
  }

  get returnedAt(): Date | null {
    return this.props.returnedAt;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  returnBook(returnedAt: Date = new Date()): void {
    if (this.props.status === "RETURNED") {
      throw new Error("Loan has already been returned");
    }

    this.props.status = "RETURNED";
    this.props.returnedAt = returnedAt;
    this.props.updatedAt = new Date();
  }

  isOverdue(currentDate: Date = new Date()): boolean {
    return (
      this.props.status === "ACTIVE" &&
      this.props.period.isOverdue(currentDate)
    );
  }
}
