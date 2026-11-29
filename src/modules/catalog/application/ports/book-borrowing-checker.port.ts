export interface BookBorrowingChecker {
  hasBorrowingHistory(bookId: string): Promise<boolean>;
}