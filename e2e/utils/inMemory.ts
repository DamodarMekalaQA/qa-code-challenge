export class InMemory {
  private static store: Map<string, any> = new Map();

  // Save a value
  static set(key: string, value: any): void {
    this.store.set(key, value);
  }

  // Retrieve a value
  static get<T>(key: string): T | undefined {
    return this.store.get(key);
  }

  // Check if key exists
  static has(key: string): boolean {
    return this.store.has(key);
  }

  // Clear all stored values
  static clear(): void {
    this.store.clear();
  }
}
