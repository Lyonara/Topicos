import { Chamado } from "./Chamado.js";

export class FilaAtendimento {
  #chamados = [];

  adicionar(chamado) {
    if (!(chamado instanceof Chamado)) {
      throw new TypeError("A fila aceita apenas instâncias de Chamado.");
    }

    const jaNaFila = this.#chamados.some((item) => item.id === chamado.id);
    if (jaNaFila) {
      throw new Error(`O chamado #${chamado.id} já está na fila.`);
    }

    this.#chamados.push(chamado);
  }

  retirarProximo() {
    if (this.#chamados.length === 0) {
      return null;
    }
    return this.#chamados.shift();
  }

  tamanho() {
    return this.#chamados.length;
  }

  obterResumo() {
    return {
      quantidadeNaFila: this.#chamados.length,
      chamadosAguardando: this.#chamados.map((c) => c.obterResumo()),
    };
  }
}