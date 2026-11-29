
import { Book } from "../aggregates/book/book.entity.js";

export interface BookRepository {
  save(book: Book): Promise<void>;

  findById(id: string): Promise<Book | null>;

  findAll(): Promise<Book[]>;

  findByISBN(isbn: string): Promise<Book | null>;
  
  delete(id: string): Promise<void>;
}
