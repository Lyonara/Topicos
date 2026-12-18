const prompt = require("prompt-sync")();

function calcularMedia(notas) {
  let soma = 0;
  for (let i = 0; i < notas.length; i++) {
    soma = soma + notas[i];
  }
  return soma / notas.length;
}

function classificarSituacao(media, frequencia) {
  if (media >= 70 && frequencia >= 75) {
    return "Aprovado";
  } else if (media >= 40 && media < 70 && frequencia >= 75) {
    return "Recuperação";
  } else {
    return "Reprovado";
  }
}

const quantidadeAlunos = number(prompt("Quantos alunos serão cadastrados? "));

const alunos = [];
let totalAprovados = 0;
let totalRecuperacao = 0;
let totalReprovados = 0;

for (let i = 0; i < quantidadeAlunos; i++) {
  console.log(`\n--- Cadastro do aluno ${i + 1} ---`);
  const nome = prompt("Nome: ");
  const matricula = prompt("Matrícula: ");

  const notas = [];
  for (let n = 1; n <= 3; n++) {
    const nota = number(prompt(`Digite a nota ${n}: `));
    notas.push(nota);
  }

  const frequencia = number(prompt("Frequência (%): "));
  const media = calcularMedia(notas);
  const situacao = classificarSituacao(media, frequencia);

  if (situacao == "Aprovado") {
    totalAprovados = totalAprovados + 1;
  } else if (situacao == "Recuperação") {
    totalRecuperacao = totalRecuperacao + 1;
  } else {
    totalReprovados = totalReprovados + 1;
  }

  alunos.push({
    nome: nome,
    matricula: matricula,
    media: media,
    situacao: situacao,
  });
}

console.log("\n=== LISTA DE ALUNOS ===");
for (let i = 0; i < alunos.length; i++) {
  const aluno = alunos[i];
  console.log(
    `Nome: ${aluno.nome} | Matrícula: ${aluno.matricula} | Média: ${aluno.media.toFixed(2)} | Situação: ${aluno.situacao}`
  );
}

console.log("\n=== RESUMO GERAL ===");
console.log("Total de aprovados:", totalAprovados);
console.log("Total em recuperação:", totalRecuperacao);
console.log("Total de reprovados:", totalReprovados);