import type { Queue } from "./Queue.js";

export class IndexQueue<T> implements Queue<T> {

    private elementos: T[] = [];
    private inicio: number = 0;
    private fim: number = 0;

    // Adiciona um elemento ao final da fila
    enqueue(elemento: T): void {
        this.elementos[this.fim] = elemento;
        this.fim++;
    }

    // Remove e retorna o primeiro elemento
    dequeue(): T | undefined {

        if (this.isEmpty()) {
            return undefined;
        }

        const elemento = this.elementos[this.inicio];

        delete this.elementos[this.inicio];

        this.inicio++;

        // Reinicia os índices quando a fila fica vazia
        if (this.inicio === this.fim) {
            this.elementos = [];
            this.inicio = 0;
            this.fim = 0;
        }

        return elemento;
    }

    // Consulta o primeiro elemento sem removê-lo
    front(): T | undefined {
        if (this.isEmpty()) {
            return undefined;
        }

        return this.elementos[this.inicio];
    }

    // Verifica se a fila está vazia
    isEmpty(): boolean {
        return this.inicio === this.fim;
    }

    // Retorna a quantidade de elementos
    size(): number {
        return this.fim - this.inicio;
    }
}