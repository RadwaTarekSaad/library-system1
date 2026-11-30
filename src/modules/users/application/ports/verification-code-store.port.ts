export interface VerificationCodeStore {
  save(
    email: string,
    code: string,
    expiresInSeconds: number,
  ): Promise<void>;

  find(email: string): Promise<string | null>;

  delete(email: string): Promise<void>;
}