const cursos = [];

function inserirCurso(cursos, codigo, nome, cargaHoraria, ativo) {
  const novoCurso = {
    codigo: codigo,
    nome: nome,
    cargaHoraria: cargaHoraria,
    ativo: ativo
  };
  cursos.push(novoCurso);
}

function listarCursos(cursos) {
  console.log("=== Lista de Cursos Cadastrados ===");
  if (cursos.length === 0) {
    console.log("Nenhum curso cadastrado.");
    return;
  }

  for (const curso of cursos) {
    const status = curso.ativo ? "Ativo" : "Inativo";
    console.log(
      `[${curso.codigo}] ${curso.nome} - ${curso.cargaHoraria}h (${status})`
    );
  }
}

function filtrarCursosAtivos(cursos) {
  return cursos.filter((curso) => curso.ativo === true);
}

function calcularMediaCargaHoraria(cursosAtivos) {
  if (cursosAtivos.length === 0) {
    return 0;
  }

  const cargasHorarias = cursosAtivos.map((curso) => curso.cargaHoraria);
  const somaCargas = cargasHorarias.reduce(
    (acumulador, cargaAtual) => acumulador + cargaAtual,
    0
  );

  return somaCargas / cursosAtivos.length;
}

function exibirRelatorio(cursos) {
  const cursosAtivos = filtrarCursosAtivos(cursos);
  const mediaAtivos = calcularMediaCargaHoraria(cursosAtivos);

  console.log("\n=== Relatório de Cursos ===");
  console.log("Total de cursos cadastrados:", cursos.length);
  console.log("Total de cursos ativos:", cursosAtivos.length);
  console.log("Média da carga horária dos cursos ativos:", mediaAtivos.toFixed(2));
}

inserirCurso(cursos, "CRS-01", "Lógica de Programação", 60, true);
inserirCurso(cursos, "CRS-02", "JavaScript Básico", 40, true);
inserirCurso(cursos, "CRS-03", "Redes de Computadores", 80, false);
inserirCurso(cursos, "CRS-04", "Banco de Dados", 60, true);

listarCursos(cursos);
exibirRelatorio(cursos);