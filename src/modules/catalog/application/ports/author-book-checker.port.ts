export interface AuthorBookChecker {
  hasBooks(authorId: string): Promise<boolean>;
}