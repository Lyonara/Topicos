import { IndexQueue } from "../estruturas/IndexQueue.js";
import type { Chamado } from "../dominio/Chamado.js";

// Fila responsável por armazenar os chamados de atendimento.
const fila = new IndexQueue<Chamado>();

// Adiciona um novo chamado ao final da fila.
export function adicionarChamado(chamado: Chamado): void {
    fila.enqueue(chamado);

    console.log("Chamado adicionado à fila:", chamado);
}

// Atende e remove o primeiro chamado da fila.
export function atenderChamado(): Chamado | undefined {
    if (fila.isEmpty()) {
        console.log("Não existem chamados aguardando atendimento.");
        return undefined;
    }

    const chamado = fila.dequeue();

    console.log("Chamado atendido:", chamado);

    return chamado;
}

// Consulta o próximo chamado sem removê-lo.
export function proximoChamado(): Chamado | undefined {
    return fila.front();
}

// Retorna a quantidade de chamados aguardando atendimento.
export function quantidadeChamados(): number {
    return fila.size();
}