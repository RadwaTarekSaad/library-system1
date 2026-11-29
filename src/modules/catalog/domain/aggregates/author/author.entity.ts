export interface AuthorProps {
  id: string;
  name: string;
  biography: string;
  createdAt: Date;
  updatedAt: Date;
}

export class Author {
  private constructor(
    private readonly props: AuthorProps
  ) {}

  static create(props: AuthorProps): Author {
    if (!props.name.trim()) {
      throw new Error("Author name is required");
    }

    return new Author(props);
  }

  get id(): string {
    return this.props.id;
  }

  get name(): string {
    return this.props.name;
  }

  get biography(): string {
    return this.props.biography;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  update(data: {
    name?: string;
    biography?: string;
  }): void {
    if (data.name !== undefined) {
      if (!data.name.trim()) {
        throw new Error("Author name cannot be empty");
      }

      this.props.name = data.name;
    }

    if (data.biography !== undefined) {
      this.props.biography = data.biography;
    }

    this.props.updatedAt = new Date();
  }
}