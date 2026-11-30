
import { and, eq } from "drizzle-orm";

import { db } from "../../../../../shared/database/client.js";

import { Loan } from "../../../domain/aggregates/loan/loan.entity.js";
import type { LoanRepository } from "../../../domain/repositories/loan.repository.js";

import { loans } from "../schemas/loans.schema.js";
import { LoanMapper } from "../mappers/loan.mapper.js";

export class DrizzleLoanRepository implements LoanRepository {
  async save(loan: Loan): Promise<void> {
    const data = LoanMapper.toPersistence(loan);

    await db
      .insert(loans)
      .values(data)
      .onConflictDoUpdate({
        target: loans.id,
        set: {
          userId: data.userId,
          bookCopyId: data.bookCopyId,
          borrowedAt: data.borrowedAt,
          dueDate: data.dueDate,
          status: data.status,
          returnedAt: data.returnedAt,
          updatedAt: data.updatedAt,
        },
      });
  }

  async findById(id: string): Promise<Loan | null> {
    const [record] = await db
      .select()
      .from(loans)
      .where(eq(loans.id, id));

    if (!record) return null;

    return LoanMapper.toDomain(record);
  }

  async findActiveByBookCopyId(
    bookCopyId: string
  ): Promise<Loan | null> {
    const [record] = await db
      .select()
      .from(loans)
      .where(
        and(
          eq(loans.bookCopyId, bookCopyId),
          eq(loans.status, "ACTIVE")
        )
      );

    if (!record) return null;

    return LoanMapper.toDomain(record);
  }

  async findActiveByUserId(userId: string): Promise<Loan[]> {
    const records = await db
      .select()
      .from(loans)
      .where(
        and(
          eq(loans.userId, userId),
          eq(loans.status, "ACTIVE")
        )
      );

    return records.map((record) => LoanMapper.toDomain(record));
  }

  async findByUserId(userId: string): Promise<Loan[]> {
    const records = await db
      .select()
      .from(loans)
      .where(eq(loans.userId, userId));

    return records.map((record) => LoanMapper.toDomain(record));
  }

  async findAll(): Promise<Loan[]> {
    const records = await db.select().from(loans);

    return records.map((record) => LoanMapper.toDomain(record));
  }
}
