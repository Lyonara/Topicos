import {
  buscarAlunoPorMatricula,
  cadastrarAluno,
  listarAlunosComSituacao,
  removerAlunoPorMatricula,
} from "./services/alunoService.js";
import {
  criarFiltroPorCurso,
  criarFiltroPorMediaMinima,
  gerarRelatorio,
  gerarRelatorioAprovadosPorNome,
  gerarRelatorioCursoCSV,
  gerarRelatorioReprovadosPorMenorMedia,
  gerarResumoPorCurso,
} from "./services/relatorioService.js";
import {
  exibirRelatorioCSV,
  exibirRelatorioLista,
  exibirResultadoCadastro,
  exibirResumoCursos,
} from "./ui/consoleUI.js";

console.log("==========================================");
console.log(" CENTRAL MODULAR DE RELATÓRIOS ACADÊMICOS ");
console.log("==========================================");

exibirRelatorioLista(
  "APROVADOS POR NOME (COLEÇÃO VAZIA)",
  gerarRelatorioAprovadosPorNome([]),
  "Coleção vazia: não há alunos cadastrados."
);
exibirResumoCursos([]);

console.log("\n--- Testes de validação ---");
exibirResultadoCadastro(
  cadastrarAluno({
    matricula: "202601",
    nome: "Al",
    email: "email-invalido",
    curso: "tads",
    notas: [8, 11],
  })
);

console.log("\n--- Cadastros válidos ---");
exibirResultadoCadastro(
  cadastrarAluno({
    matricula: " 202601 ",
    nome: "  carlos eduardo  ",
    email: "CARLOS@IFRN.EDU.BR ",
    curso: " tads ",
    notas: [7.5, 8.0, 6.5],
  })
);

exibirResultadoCadastro(
  cadastrarAluno({
    matricula: "202602",
    nome: "Ana Beatriz",
    email: "ana.beatriz@ifrn.edu.br",
    curso: "info",
    notas: [9.0, 8.5, 9.5],
  })
);

exibirResultadoCadastro(
  cadastrarAluno({
    matricula: "202603",
    nome: "Bruno Lima",
    email: "bruno@ifrn.edu.br",
    curso: "tads",
    notas: [4.0, 5.0, 3.5],
  })
);

exibirResultadoCadastro(
  cadastrarAluno({
    matricula: "202604",
    nome: "Marina Sem Notas",
    email: "marina@ifrn.edu.br",
    curso: "info",
    notas: [], // aluno sem notas -> média 0 -> REPROVADO (média mínima padrão 6)
  })
);

exibirResultadoCadastro(
  cadastrarAluno(
    {
      matricula: "202605",
      nome: "Diego Costa",
      email: "diego@ifrn.edu.br",
      curso: "tads",
      notas: [6.5, 6.5],
    },
    7
  )
);

console.log("\n--- Teste de matrícula duplicada ---");
exibirResultadoCadastro(
  cadastrarAluno({
    matricula: "202601",
    nome: "Outro Nome",
    email: "outro@ifrn.edu.br",
    curso: "tads",
    notas: [10, 10],
  })
);

// Busca e remoção por matrícula
console.log("\n--- Busca e remoção ---");
const buscado = buscarAlunoPorMatricula("202602");
console.log("Busca 202602:", buscado ? `${buscado.nome} (${buscado.situacao})` : "Não encontrado");

const removido = removerAlunoPorMatricula("202605");
console.log("Remoção 202605:", removido ? "Removido com sucesso" : "Não encontrado");

// 4. Quatro relatórios obrigatórios
const alunosAtuais = listarAlunosComSituacao(6);

exibirRelatorioLista(
  "1. APROVADOS POR NOME",
  gerarRelatorioAprovadosPorNome(alunosAtuais, 6),
  "Nenhum aluno aprovado."
);

exibirRelatorioLista(
  "2. REPROVADOS (MENOR PARA MAIOR MÉDIA)",
  gerarRelatorioReprovadosPorMenorMedia(alunosAtuais, 6),
  "Nenhum aluno reprovado."
);

exibirRelatorioCSV("TADS", gerarRelatorioCursoCSV(alunosAtuais, "TADS"));
exibirRelatorioCSV("CURSO_INEXISTENTE", gerarRelatorioCursoCSV(alunosAtuais, "CURSO_INEXISTENTE"));

exibirResumoCursos(gerarResumoPorCurso(alunosAtuais));

// Demonstração direta da HOF gerarRelatorio + closure de média mínima
const filtroMediaOito = criarFiltroPorMediaMinima(8);
const filtroInfo = criarFiltroPorCurso("INFO");
const alunosInfoComMediaOito = gerarRelatorio(
  alunosAtuais,
  (aluno) => filtroInfo(aluno) && filtroMediaOito(aluno),
  (aluno) => `${aluno.nome} - ${aluno.curso} - Média ${aluno.media.toFixed(1)}`
);
exibirRelatorioLista(
  "EXTRA (HOF + CLOSURE): INFO COM MÉDIA >= 8.0",
  alunosInfoComMediaOito,
  "Nenhum aluno atende ao critério."
);
