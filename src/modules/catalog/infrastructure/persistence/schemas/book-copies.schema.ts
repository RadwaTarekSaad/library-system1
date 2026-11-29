import {
  pgTable,
  uuid,
  varchar,
  timestamp,
} from "drizzle-orm/pg-core";

import { books } from "./books.schema.js";

export const bookCopies = pgTable("book_copies", {
  id: uuid("id").primaryKey().defaultRandom(),

  bookId: uuid("book_id")
    .notNull()
    .references(() => books.id, { onDelete: "restrict" }),

  barcode: varchar("barcode", { length: 100 })
    .notNull()
    .unique(),

  status: varchar("status", { length: 20 })
    .notNull()
    .default("AVAILABLE"),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull(),
});