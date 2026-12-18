// src/models/Turma.js
import { Estudante } from "./Estudante.js";
import { VinculoNaTurma } from "./VinculoNaTurma.js";

export class Turma {
  #vinculos = [];

  constructor(codigo, componenteCurricular) {
    if (!codigo?.trim()) {
      throw new Error("O código da turma é obrigatório.");
    }
    if (!componenteCurricular?.trim()) {
      throw new Error("O componente curricular é obrigatório.");
    }

    this.codigo = codigo.trim();
    this.componenteCurricular = componenteCurricular.trim();
  }

  matricular(estudante, dataDeEntrada = new Date(), frequenciaPercentual = 100) {
    if (!(estudante instanceof Estudante)) {
      throw new TypeError("Informe uma instância de Estudante para matricular.");
    }

    const jaExiste = this.#vinculos.some(
      (vinculo) => vinculo.estudante.matricula === estudante.matricula
    );
    if (jaExiste) {
      throw new Error(`Estudante com matrícula ${estudante.matricula} já está nesta turma.`);
    }

    const vinculo = new VinculoNaTurma(estudante, dataDeEntrada, frequenciaPercentual);
    this.#vinculos.push(vinculo);
    return vinculo;
  }

  listarMatriculados() {
    return this.#vinculos.map((vinculo) => ({
      nome: vinculo.estudante.nome,
      matricula: vinculo.estudante.matricula,
      dataDeEntrada: vinculo.dataDeEntrada,
      frequencia: vinculo.frequenciaPercentual,
    }));
  }

  obterResumo() {
    return {
      codigo: this.codigo,
      componenteCurricular: this.componenteCurricular,
      totalMatriculados: this.#vinculos.length,
      matriculados: this.listarMatriculados(),
    };
  }
}