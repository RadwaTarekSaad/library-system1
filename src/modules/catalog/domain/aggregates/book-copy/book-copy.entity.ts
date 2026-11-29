
export type BookCopyStatus =
  | "AVAILABLE"
  | "BORROWED"
  | "LOST"
  | "DAMAGED";

export interface BookCopyProps {
  id: string;
  bookId: string;
  barcode: string;
  status: BookCopyStatus;
  createdAt: Date;
  updatedAt: Date;
}

export class BookCopy {
  private constructor(
    private readonly props: BookCopyProps
  ) {}

  static create(props: BookCopyProps): BookCopy {
    if (!props.bookId.trim()) {
      throw new Error("Book ID is required");
    }

    if (!props.barcode.trim()) {
      throw new Error("Barcode is required");
    }

    return new BookCopy({ ...props });
  }

  get id(): string {
    return this.props.id;
  }

  get bookId(): string {
    return this.props.bookId;
  }

  get barcode(): string {
    return this.props.barcode;
  }

  get status(): BookCopyStatus {
    return this.props.status;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }


borrow(): void {
  if (this.props.status !== "AVAILABLE") {
    throw new Error("Book copy is not available for borrowing");
  }

  this.props.status = "BORROWED";
  this.props.updatedAt = new Date();
}

return(): void {
  if (this.props.status !== "BORROWED") {
    throw new Error("Book copy is not borrowed");
  }

  this.props.status = "AVAILABLE";
  this.props.updatedAt = new Date();
}

}
