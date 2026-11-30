
export class PasswordHash {
  private constructor(private readonly value: string) {}

  static create(hash: string): PasswordHash {
    const normalizedHash = hash.trim();

    if (!normalizedHash) {
      throw new Error("Password hash is required");
    }

    return new PasswordHash(normalizedHash);
  }

  getValue(): string {
    return this.value;
  }

  equals(other: PasswordHash): boolean {
    return this.value === other.value;
  }
}
