
export type BookCopyStatus =
  | "AVAILABLE"
  | "BORROWED"
  | "LOST"
  | "DAMAGED";

export interface BookCopyReader {
  findById(
    bookCopyId: string
  ): Promise<{
    id: string;
    status: BookCopyStatus;
  } | null>;
}
