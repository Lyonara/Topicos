export class Estudante {
  #notas = [];

  constructor(matricula, nome, curso) {
    if (!matricula?.trim()) {
      throw new Error("A matrícula é obrigatória.");
    }
    if (!nome?.trim()) {
      throw new Error("O nome é obrigatório.");
    }
    if (!curso?.trim()) {
      throw new Error("O curso é obrigatório.");
    }

    this.matricula = matricula.trim();
    this.nome = nome.trim();
    this.curso = curso.trim();
  }

  adicionarNota(nota) {
    if (typeof nota !== "number" || Number.isNaN(nota) || nota < 0 || nota > 10) {
      throw new RangeError("A nota deve ser um número entre 0 e 10.");
    }
    this.#notas.push(nota);
  }

  listarNotas() {
    return [...this.#notas];
  }

  calcularMedia() {
    if (this.#notas.length === 0) {
      return 0;
    }
    const soma = this.#notas.reduce((acc, nota) => acc + nota, 0);
    return soma / this.#notas.length;
  }

  obterResumo() {
    return {
      matricula: this.matricula,
      nome: this.nome,
      curso: this.curso,
      media: Number(this.calcularMedia().toFixed(2)),
      quantidadeNotas: this.#notas.length,
    };
  }
}