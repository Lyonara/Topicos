export function exibirResultadoCadastro(resultado) {
  if (!resultado.sucesso) {
    console.log("[ERRO] Cadastro rejeitado:");
    for (const erro of resultado.erros) {
      console.log(`  - ${erro}`);
    }
    return;
  }

  const { aluno } = resultado;
  const infoNotas = aluno.notas.length > 0 ? aluno.notas.join(", ") : "sem notas";
  console.log(
    `[OK] Cadastrado: ${aluno.nome} (${aluno.matricula}) | Curso: ${aluno.curso} | Notas: [${infoNotas}] | Média: ${aluno.media.toFixed(1)} | ${aluno.situacao}`
  );
}

export function exibirRelatorioLista(titulo, linhas, mensagemVazia = "Nenhum registro encontrado.") {
  console.log(`\n=== ${titulo} ===`);
  if (!Array.isArray(linhas) || linhas.length === 0) {
    console.log(mensagemVazia);
    return;
  }
  for (const linha of linhas) {
    console.log(linha);
  }
}

export function exibirRelatorioCSV(curso, relatorioCsv) {
  console.log(`\n=== CSV - CURSO: ${String(curso).toUpperCase()} ===`);
  if (!relatorioCsv.existeCurso) {
    console.log(`Curso "${curso}" inexistente ou sem alunos cadastrados.`);
    return;
  }
  for (const linha of relatorioCsv.linhas) {
    console.log(linha);
  }
}

export function exibirResumoCursos(resumo) {
  console.log("\n=== RESUMO POR CURSO ===");
  if (!Array.isArray(resumo) || resumo.length === 0) {
    console.log("Nenhum aluno cadastrado para gerar resumo por curso.");
    return;
  }
  for (const item of resumo) {
    console.log(
      `Curso: ${item.curso} | Quantidade: ${item.quantidade} | Média geral: ${item.mediaGeral.toFixed(1)}`
    );
  }
}
