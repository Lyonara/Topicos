import { Queue } from "../collections/Queue";

export class UndirectedGraph {
  private readonly adjacency = new Map<string, Set<string>>();

  addVertex(vertex: string): void {
    if (!this.adjacency.has(vertex)) {
      this.adjacency.set(vertex, new Set<string>());
    }
  }

  addEdge(a: string, b: string): void {
    this.addVertex(a);
    this.addVertex(b);
    this.adjacency.get(a)!.add(b);
    this.adjacency.get(b)!.add(a);
  }

  hasVertex(vertex: string): boolean {
    return this.adjacency.has(vertex);
  }

  neighbors(vertex: string): string[] {
    return [...(this.adjacency.get(vertex) ?? new Set<string>())];
  }

  breadthFirst(start: string, queue: Queue<string> = new Queue<string>()): string[] {
    if (!this.hasVertex(start)) {
      return [];
    }

    const visited = new Set<string>();
    const order: string[] = [];

    visited.add(start);
    queue.enqueue(start);

    while (!queue.isEmpty()) {
      const current = queue.dequeue()!;
      order.push(current);

      for (const neighbor of this.neighbors(current)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.enqueue(neighbor);
        }
      }
    }

    return order;
  }

  shortestUnweightedPath(
    start: string,
    target: string,
    queue: Queue<string> = new Queue<string>(),
  ): string[] | null {
    if (!this.hasVertex(start) || !this.hasVertex(target)) {
      return null;
    }

    if (start === target) {
      return [start];
    }

    const visited = new Set<string>();
    const previous = new Map<string, string | null>();

    visited.add(start);
    previous.set(start, null);
    queue.enqueue(start);

    while (!queue.isEmpty()) {
      const current = queue.dequeue()!;
      if (current === target) {
        break;
      }

      for (const neighbor of this.neighbors(current)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          previous.set(neighbor, current);
          queue.enqueue(neighbor);
        }
      }
    }

    if (!visited.has(target)) {
      return null;
    }

    const path: string[] = [];
    let current: string | null = target;
    while (current !== null) {
      path.push(current);
      current = previous.get(current) ?? null;
    }

    return path.reverse();
  }
}

export function createInitialCampusGraph(): UndirectedGraph {
  const graph = new UndirectedGraph();
  for (const sector of [
    "PORTARIA",
    "PÁTIO",
    "DIATINF",
    "LABORATÓRIOS",
    "BIBLIOTECA",
    "REFEITÓRIO",
    "SETOR_ISOLADO",
  ]) {
    graph.addVertex(sector);
  }

  graph.addEdge("PORTARIA", "PÁTIO");
  graph.addEdge("PÁTIO", "DIATINF");
  graph.addEdge("DIATINF", "LABORATÓRIOS");
  graph.addEdge("PÁTIO", "BIBLIOTECA");
  graph.addEdge("BIBLIOTECA", "REFEITÓRIO");
  graph.addEdge("REFEITÓRIO", "PÁTIO");
  graph.addEdge("LABORATÓRIOS", "BIBLIOTECA");

  return graph;
}