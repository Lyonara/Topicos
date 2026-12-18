// src/models/VinculoNaTurma.js
import { Estudante } from "./Estudante.js";

export class VinculoNaTurma {
  constructor(estudante, dataDeEntrada = new Date(), frequenciaPercentual = 100) {
    if (!(estudante instanceof Estudante)) {
      throw new TypeError("O vínculo exige uma instância válida de Estudante.");
    }
    this.estudante = estudante;
    this.dataDeEntrada = dataDeEntrada;
    this.frequenciaPercentual = frequenciaPercentual;
  }
}