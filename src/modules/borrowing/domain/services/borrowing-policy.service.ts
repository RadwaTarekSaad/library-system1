
export interface BorrowingPolicyProps {
  maxActiveLoans: number;
}

export class BorrowingPolicy {
  private constructor(
    private readonly props: BorrowingPolicyProps
  ) {}

  static create(props: BorrowingPolicyProps): BorrowingPolicy {
    if (props.maxActiveLoans <= 0) {
      throw new Error("Maximum active loans must be greater than zero");
    }

    return new BorrowingPolicy(props);
  }

  canBorrow(activeLoansCount: number): boolean {
    return activeLoansCount < this.props.maxActiveLoans;
  }

  get maxActiveLoans(): number {
    return this.props.maxActiveLoans;
  }
}
