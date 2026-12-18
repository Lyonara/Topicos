import { Repository } from "./Repository";

export class InMemoryRepository<K, V> implements Repository<K, V> {
  private readonly data = new Map<K, V>();

  save(key: K, value: V): void {
    this.data.set(key, value);
  }

  findById(key: K): V | undefined {
    return this.data.get(key);
  }

  has(key: K): boolean {
    return this.data.has(key);
  }

  delete(key: K): boolean {
    return this.data.delete(key);
  }

  findAll(): V[] {
    return [...this.data.values()];
  }

  size(): number {
    return this.data.size;
  }
}