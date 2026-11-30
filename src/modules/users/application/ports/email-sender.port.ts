export interface EmailSender {
  sendVerificationEmail(
    email: string,
    verificationCode: string,
  ): Promise<void>;
}