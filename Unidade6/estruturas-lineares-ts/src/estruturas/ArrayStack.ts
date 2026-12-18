import { Stack } from "./Stack.js";

export class ArrayStack<T> implements Stack<T> {

    private elementos: T[] = [];

    // Adiciona um elemento ao topo da pilha
    push(elemento: T): void {
        this.elementos.push(elemento);
    }

    // Remove e retorna o último elemento
    pop(): T | undefined {
        return this.elementos.pop();
    }

    // Consulta o último elemento sem removê-lo
    peek(): T | undefined {
        return this.elementos[this.elementos.length - 1];
    }

    // Verifica se a pilha está vazia
    isEmpty(): boolean {
        return this.elementos.length === 0;
    }

    // Retorna a quantidade de elementos
    size(): number {
        return this.elementos.length;
    }
}