import { Estudante } from "./Estudante.js";

const ESTADOS_VALIDOS = {
  ABERTO: "ABERTO",
  EM_ATENDIMENTO: "EM_ATENDIMENTO",
  FINALIZADO: "FINALIZADO",
};

export class Chamado {
  #status = ESTADOS_VALIDOS.ABERTO;
  #responsavel = null;

  constructor(id, titulo, solicitante, responsavel = null) {
    if (id === undefined || id === null || String(id).trim() === "") {
      throw new Error("O id do chamado é obrigatório.");
    }
    if (!titulo?.trim()) {
      throw new Error("O título do chamado é obrigatório.");
    }
    if (!(solicitante instanceof Estudante)) {
      throw new TypeError("O solicitante deve ser uma instância de Estudante.");
    }

    this.id = id;
    this.titulo = titulo.trim();
    this.solicitante = solicitante;

    if (responsavel) {
      this.#responsavel = responsavel;
    }
  }

  iniciarAtendimento(responsavel) {
    if (this.#status !== ESTADOS_VALIDOS.ABERTO) {
      throw new Error("Somente chamados com status ABERTO podem iniciar atendimento.");
    }
    if (!responsavel) {
      throw new Error("É necessário informar um responsável para iniciar o atendimento.");
    }

    this.#responsavel = responsavel;
    this.#status = ESTADOS_VALIDOS.EM_ATENDIMENTO;
  }

  finalizar() {
    if (this.#status !== ESTADOS_VALIDOS.EM_ATENDIMENTO) {
      throw new Error("Somente chamados EM_ATENDIMENTO podem ser finalizados.");
    }
    this.#status = ESTADOS_VALIDOS.FINALIZADO;
  }

  obterStatus() {
    return this.#status;
  }

  obterResumo() {
    return {
      id: this.id,
      titulo: this.titulo,
      status: this.#status,
      solicitante: this.solicitante.nome,
      matriculaSolicitante: this.solicitante.matricula,
      responsavel:
        typeof this.#responsavel === "string"
          ? this.#responsavel
          : this.#responsavel?.nome ?? null,
    };
  }
}
