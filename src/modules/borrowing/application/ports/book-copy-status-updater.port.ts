
export type BorrowableBookCopyStatus = "AVAILABLE" | "BORROWED";

export interface BookCopyStatusUpdater {
  updateStatus(
    bookCopyId: string,
    status: BorrowableBookCopyStatus
  ): Promise<boolean>;
}
