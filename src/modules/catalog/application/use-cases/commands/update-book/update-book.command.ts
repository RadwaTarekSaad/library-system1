
export interface UpdateBookCommand {
  id: string;
  title?: string;
  description?: string;
  isbn?: string;
  publishedYear?: number;
  authorIds?: string[];
}
