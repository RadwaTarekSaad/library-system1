
import { Email } from "./email.vo.js";
import { PasswordHash } from "./password-hash.vo.js";
import { isUserRole } from "./user-role.js";

import type { UserRole } from "./user-role.js";

export interface UserProps {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  isEmailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface UserState {
  id: string;
  firstName: string;
  lastName: string;
  email: Email;
  passwordHash: PasswordHash;
  role: UserRole;
  isEmailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class User {
  private constructor(
    private readonly props: UserState,
  ) {}

  static create(props: UserProps): User {
    if (!props.id.trim()) {
      throw new Error("User ID is required");
    }

    if (!props.firstName.trim()) {
      throw new Error("First name is required");
    }

    if (!props.lastName.trim()) {
      throw new Error("Last name is required");
    }

    if (!isUserRole(props.role)) {
      throw new Error("Invalid user role");
    }

    return new User({
      ...props,
      firstName: props.firstName.trim(),
      lastName: props.lastName.trim(),
      email: Email.create(props.email),
      passwordHash: PasswordHash.create(props.passwordHash),
    });
  }
  verifyEmail(verifiedAt: Date = new Date()): void {
    if (this.props.isEmailVerified) {
      return;
    }

    this.props.isEmailVerified = true;
    this.props.updatedAt = verifiedAt;
  }
  get id(): string {
    return this.props.id;
  }

  get firstName(): string {
    return this.props.firstName;
  }

  get lastName(): string {
    return this.props.lastName;
  }

  get email(): string {
    return this.props.email.getValue();
  }

  get passwordHash(): string {
    return this.props.passwordHash.getValue();
  }

  get role(): UserRole {
    return this.props.role;
  }

  get isEmailVerified(): boolean {
    return this.props.isEmailVerified;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }
}
