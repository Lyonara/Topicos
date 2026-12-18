import { calcularMedia, classificarSituacao } from "../utils/calculos.js";

export function gerarRelatorio(alunos, filtrar, formatar, comparar = null) {
  if (!Array.isArray(alunos) || alunos.length === 0) {
    return [];
  }

  const filtrados = alunos.filter(filtrar);
  const ordenados = typeof comparar === "function" ? [...filtrados].sort(comparar) : filtrados;
  return ordenados.map(formatar);
}

export function criarFiltroPorMediaMinima(mediaMinima = 6) {
  return function filtrarPorMedia(aluno) {
    const media = typeof aluno.media === "number" ? aluno.media : calcularMedia(aluno.notas);
    return media >= mediaMinima;
  };
}

export function criarFiltroPorCurso(curso) {
  const cursoNormalizado = String(curso ?? "").trim().toUpperCase();
  return function filtrarPorCurso(aluno) {
    return String(aluno.curso ?? "").trim().toUpperCase() === cursoNormalizado;
  };
}

export function gerarRelatorioAprovadosPorNome(alunos, mediaMinima = 6) {
  return gerarRelatorio(
    alunos,
    (aluno) => {
      const media = typeof aluno.media === "number" ? aluno.media : calcularMedia(aluno.notas);
      const situacao = aluno.situacao ?? classificarSituacao(media, mediaMinima);
      return situacao === "APROVADO";
    },
    (aluno) => {
      const media = typeof aluno.media === "number" ? aluno.media : calcularMedia(aluno.notas);
      const obsNotas = aluno.notas.length === 0 ? " (sem notas)" : "";
      return `${aluno.nome} (${aluno.matricula}) - Média: ${media.toFixed(1)}${obsNotas}`;
    },
    (a, b) => a.nome.localeCompare(b.nome, "pt-BR")
  );
}

export function gerarRelatorioReprovadosPorMenorMedia(alunos, mediaMinima = 6) {
  const obterMediaAluno = (aluno) =>
    typeof aluno.media === "number" ? aluno.media : calcularMedia(aluno.notas);

  return gerarRelatorio(
    alunos,
    (aluno) => {
      const media = obterMediaAluno(aluno);
      const situacao = aluno.situacao ?? classificarSituacao(media, mediaMinima);
      return situacao === "REPROVADO";
    },
    (aluno) => {
      const media = obterMediaAluno(aluno);
      const obsNotas = aluno.notas.length === 0 ? " (sem notas)" : "";
      return `${aluno.nome} (${aluno.matricula}) - Média: ${media.toFixed(1)}${obsNotas}`;
    },
    (a, b) => obterMediaAluno(a) - obterMediaAluno(b)
  );
}

export function gerarRelatorioCursoCSV(alunos, curso) {
  const cursoNormalizado = String(curso ?? "").trim().toUpperCase();
  const filtroCurso = criarFiltroPorCurso(cursoNormalizado);

  const existeCursoEmGeral = Array.isArray(alunos) && alunos.some(filtroCurso);
  if (!existeCursoEmGeral) {
    return { existeCurso: false, linhas: [] };
  }

  const cabecalho = "id,matricula,nome,email,curso,media,situacao";
  const registros = gerarRelatorio(
    alunos,
    filtroCurso,
    (aluno) => {
      const media = typeof aluno.media === "number" ? aluno.media : calcularMedia(aluno.notas);
      const situacao = aluno.situacao ?? classificarSituacao(media);
      return `${aluno.id},"${aluno.matricula}","${aluno.nome}","${aluno.email}","${aluno.curso}",${media.toFixed(1)},${situacao}`;
    }
  );

  return {
    existeCurso: true,
    linhas: [cabecalho, ...registros],
  };
}

export function gerarResumoPorCurso(alunos) {
  if (!Array.isArray(alunos) || alunos.length === 0) {
    return [];
  }

  const mapaCursos = new Map();

  for (const aluno of alunos) {
    const curso = String(aluno.curso ?? "SEM_CURSO").trim().toUpperCase();
    const mediaAluno =
      typeof aluno.media === "number" ? aluno.media : calcularMedia(aluno.notas);

    if (!mapaCursos.has(curso)) {
      mapaCursos.set(curso, { curso, quantidade: 0, somaMedias: 0 });
    }

    const atual = mapaCursos.get(curso);
    atual.quantidade += 1;
    atual.somaMedias += mediaAluno;
  }

  return Array.from(mapaCursos.values()).map(({ curso, quantidade, somaMedias }) => ({
    curso,
    quantidade,
    mediaGeral: quantidade > 0 ? somaMedias / quantidade : 0,
  }));
}