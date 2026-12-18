import { Queue } from "./Queue.js";

export class ShiftQueue<T> implements Queue<T> {

    private elementos: T[] = [];

    // Adiciona um elemento ao final da fila
    enqueue(elemento: T): void {
        this.elementos.push(elemento);
    }

    // Remove e retorna o primeiro elemento
    dequeue(): T | undefined {
        return this.elementos.shift();
    }

    // Consulta o primeiro elemento sem removê-lo
    front(): T | undefined {
        return this.elementos[0];
    }

    // Verifica se a fila está vazia
    isEmpty(): boolean {
        return this.elementos.length === 0;
    }

    // Retorna a quantidade de elementos
    size(): number {
        return this.elementos.length;
    }
}