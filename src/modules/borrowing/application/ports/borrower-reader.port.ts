
export interface BorrowerReader {
  exists(userId: string): Promise<boolean>;
}
