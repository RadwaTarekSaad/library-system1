export interface BookProps {
  id: string;
  title: string;
  description: string;
  isbn: string;
  publishedYear: number;
  authorIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

export class Book {
  private constructor(private readonly props: BookProps) {}

  static create(props: BookProps): Book {
    if (!props.title.trim()) {
      throw new Error("Book title is required");
    }

    if (!props.isbn.trim()) {
      throw new Error("Book ISBN is required");
    }

    if (
      props.publishedYear < 1 ||
      props.publishedYear > new Date().getFullYear()
    ) {
      throw new Error("Invalid published year");
    }

    return new Book(props);
  }

  update(data: {
    title?: string;
    description?: string;
    isbn?: string;
    publishedYear?: number;
    authorIds?: string[];
  }): void {
    if (data.title !== undefined) {
      if (!data.title.trim()) {
        throw new Error("Book title cannot be empty");
      }

      this.props.title = data.title;
    }

    if (data.description !== undefined) {
      this.props.description = data.description;
    }

    if (data.isbn !== undefined) {
      if (!data.isbn.trim()) {
        throw new Error("Book ISBN cannot be empty");
      }

      this.props.isbn = data.isbn;
    }

    if (data.publishedYear !== undefined) {
      if (
        data.publishedYear < 1 ||
        data.publishedYear > new Date().getFullYear()
      ) {
        throw new Error("Invalid published year");
      }

      this.props.publishedYear = data.publishedYear;
    }

    if (data.authorIds !== undefined) {
      this.props.authorIds = [...data.authorIds];
    }

    this.props.updatedAt = new Date();
  }

  get id(): string {
    return this.props.id;
  }

  get title(): string {
    return this.props.title;
  }

  get description(): string {
    return this.props.description;
  }

  get isbn(): string {
    return this.props.isbn;
  }

  get publishedYear(): number {
    return this.props.publishedYear;
  }

  get authorIds(): string[] {
    return [...this.props.authorIds];
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }
}
