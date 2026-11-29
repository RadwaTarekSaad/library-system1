
export interface AddBookCommand {
  title: string;
  description: string;
  isbn: string;
  publishedYear: number;
  authorIds: string[];
}
