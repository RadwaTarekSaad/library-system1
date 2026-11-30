
export interface LoanPeriodProps {
  borrowedAt: Date;
  dueDate: Date;
}

export class LoanPeriod {
  private constructor(private readonly props: LoanPeriodProps) {}

  static create(props: LoanPeriodProps): LoanPeriod {
    if (props.dueDate <= props.borrowedAt) {
      throw new Error("Due date must be after borrowed date");
    }

    return new LoanPeriod({ ...props });
  }

  get borrowedAt(): Date {
    return this.props.borrowedAt;
  }

  get dueDate(): Date {
    return this.props.dueDate;
  }

  isOverdue(currentDate: Date = new Date()): boolean {
    return currentDate > this.props.dueDate;
  }
}
