/**
 * @typedef {Object} Aluno
 * @property {number} id - Identificador interno sequencial.
 * @property {string} matricula - Matrícula institucional normalizada.
 * @property {string} nome - Nome completo normalizado.
 * @property {string} email - E-mail normalizado em minúsculas.
 * @property {string} curso - Sigla/nome do curso normalizado.
 * @property {number[]} notas - Lista de notas entre 0 e 10.
 */

/**
 * Cria um objeto de aluno sem mutar arrays externos.
 * @param {Aluno} dados - Dados do aluno.
 * @returns {Aluno} Novo objeto de aluno.
 */
export function criarAluno({ id, matricula, nome, email, curso, notas = [] }) {
  return {
    id,
    matricula,
    nome,
    email,
    curso,
    notas: Array.isArray(notas) ? [...notas] : [],
  };
}
