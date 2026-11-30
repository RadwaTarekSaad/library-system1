
import { describe, it, expect } from "vitest";
import { UserRegisteredEvent } from "./user-registered.event.js";

describe("UserRegisteredEvent", () => {
  it("should create an event successfully", () => {
    const event = new UserRegisteredEvent(
      "user-123",
      "tata@example.com",
    );

    expect(event.eventName).toBe("user.registered");
    expect(event.userId).toBe("user-123");
    expect(event.email).toBe("tata@example.com");
    expect(event.occurredAt).toBeInstanceOf(Date);
  });

  it("should reject an empty user ID", () => {
    expect(
      () => new UserRegisteredEvent("", "tata@example.com"),
    ).toThrow("User ID is required");
  });

  it("should reject an empty email", () => {
    expect(
      () => new UserRegisteredEvent("user-123", ""),
    ).toThrow("Email is required");
  });
});
