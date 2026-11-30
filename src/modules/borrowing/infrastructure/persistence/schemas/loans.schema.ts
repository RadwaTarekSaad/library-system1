
import {
  pgTable,
  uuid,
  varchar,
  timestamp,
  index,
} from "drizzle-orm/pg-core";

import { users } from "../../../../users/infrastructure/persistence/schemas/users.schema.js";
import { bookCopies } from "../../../../catalog/infrastructure/persistence/schemas/book-copies.schema.js";

export const loans = pgTable(
  "loans",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "restrict" }),

    bookCopyId: uuid("book_copy_id")
      .notNull()
      .references(() => bookCopies.id, { onDelete: "restrict" }),

    borrowedAt: timestamp("borrowed_at").notNull(),

    dueDate: timestamp("due_date").notNull(),

    status: varchar("status", { length: 20 })
      .notNull()
      .default("ACTIVE"),

    returnedAt: timestamp("returned_at"),

    createdAt: timestamp("created_at")
      .defaultNow()
      .notNull(),

    updatedAt: timestamp("updated_at")
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("loans_user_id_idx").on(table.userId),
    index("loans_book_copy_id_idx").on(table.bookCopyId),
    index("loans_status_idx").on(table.status),
  ]
);
