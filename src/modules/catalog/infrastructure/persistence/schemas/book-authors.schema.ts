import {
  pgTable,
  uuid,
  primaryKey,
} from "drizzle-orm/pg-core";

import { books } from "./books.schema.js";
import { authors } from "./authors.schema.js";

export const bookAuthors = pgTable(
  "book_authors",
  {
    bookId: uuid("book_id")
      .notNull()
      .references(() => books.id, { onDelete: "restrict" }),

    authorId: uuid("author_id")
      .notNull()
      .references(() => authors.id, { onDelete: "restrict" }),
  },
  (table) => [
    primaryKey({ columns: [table.bookId, table.authorId] }),
  ]
);