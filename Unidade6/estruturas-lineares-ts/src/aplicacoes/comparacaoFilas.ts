import { ShiftQueue } from "../estruturas/ShiftQueue.js";
import { IndexQueue } from "../estruturas/IndexQueue.js";

// Demonstração da fila baseada em shift().
export function demonstrarShiftQueue(): void {
    const fila = new ShiftQueue<number>();

    fila.enqueue(10);
    fila.enqueue(20);
    fila.enqueue(30);

    console.log("\n--- ShiftQueue ---");
    console.log("Quantidade de elementos:", fila.size());
    console.log("Primeiro elemento:", fila.front());

    console.log("Removido:", fila.dequeue());
    console.log("Nova quantidade:", fila.size());
}

// Demonstração da fila baseada em índices.
export function demonstrarIndexQueue(): void {
    const fila = new IndexQueue<number>();

    fila.enqueue(10);
    fila.enqueue(20);
    fila.enqueue(30);

    console.log("\n--- IndexQueue ---");
    console.log("Quantidade de elementos:", fila.size());
    console.log("Primeiro elemento:", fila.front());

    console.log("Removido:", fila.dequeue());
    console.log("Nova quantidade:", fila.size());
}

// Compara qualitativamente as duas implementações.
export function compararFilas(): void {
    console.log("\n--- Comparação de desempenho ---");

    console.log("ShiftQueue:");
    console.log("Enqueue: O(1) amortizado");
    console.log("Dequeue: O(n), pois utiliza shift().");

    console.log("\nIndexQueue:");
    console.log("Enqueue: O(1) amortizado");
    console.log("Dequeue: O(1), pois utiliza índices.");
}