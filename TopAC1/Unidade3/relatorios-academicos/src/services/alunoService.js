import { criarAluno } from "../models/aluno.js";
import * as AlunoRepository from "../repositories/alunoRepository.js";
import { anexarMediaESituacao } from "../utils/calculos.js";
import { normalizarDadosAluno, validarDadosAluno } from "../utils/validacoes.js";

export function cadastrarAluno(dadosEntrada, mediaMinima = 6) {
  const dadosNormalizados = normalizarDadosAluno(dadosEntrada);
  const erros = validarDadosAluno(dadosNormalizados);

  if (erros.length > 0) {
    return { sucesso: false, erros, aluno: null };
  }

  const duplicado = AlunoRepository.buscarPorMatricula(dadosNormalizados.matricula);
  if (duplicado) {
    return {
      sucesso: false,
      erros: [`Já existe um aluno cadastrado com a matrícula "${dadosNormalizados.matricula}".`],
      aluno: null,
    };
  }

  const novoAluno = criarAluno({
    id: AlunoRepository.obterProximoId(),
    ...dadosNormalizados,
  });

  AlunoRepository.salvar(novoAluno);

  return {
    sucesso: true,
    erros: [],
    aluno: anexarMediaESituacao(novoAluno, mediaMinima),
  };
}

export function buscarAlunoPorMatricula(matricula, mediaMinima = 6) {
  const matriculaNormalizada = String(matricula ?? "").trim().toUpperCase();
  const aluno = AlunoRepository.buscarPorMatricula(matriculaNormalizada);
  return aluno ? anexarMediaESituacao(aluno, mediaMinima) : null;
}

export function removerAlunoPorMatricula(matricula) {
  const matriculaNormalizada = String(matricula ?? "").trim().toUpperCase();
  return AlunoRepository.removerPorMatricula(matriculaNormalizada);
}

export function listarAlunosComSituacao(mediaMinima = 6) {
  return AlunoRepository.listarTodos().map((aluno) =>
    anexarMediaESituacao(aluno, mediaMinima)
  );
}
