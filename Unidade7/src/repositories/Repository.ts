export interface Repository<K, V> {
  save(key: K, value: V): void;
  findById(key: K): V | undefined;
  has(key: K): boolean;
  delete(key: K): boolean;
  findAll(): V[];
  size(): number;
}