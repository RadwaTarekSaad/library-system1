
export class UserRegisteredEvent {
  readonly eventName = "user.registered";
  readonly occurredAt: Date;

  constructor(
    public readonly userId: string,
    public readonly email: string,
  ) {
    if (!userId.trim()) {
      throw new Error("User ID is required");
    }

    if (!email.trim()) {
      throw new Error("Email is required");
    }

    this.occurredAt = new Date();
  }
}
