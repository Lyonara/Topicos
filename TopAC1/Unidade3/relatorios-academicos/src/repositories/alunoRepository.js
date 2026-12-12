const alunos = [];
let proximoId = 1;

export function obterProximoId() {
  const idAtual = proximoId;
  proximoId += 1;
  return idAtual;
}

export function salvar(aluno) {
  alunos.push(aluno);
  return { ...aluno, notas: [...aluno.notas] };
}

export function buscarPorMatricula(matricula) {
  const encontrado = alunos.find((aluno) => aluno.matricula === matricula);
  return encontrado ? { ...encontrado, notas: [...encontrado.notas] } : null;
}

export function removerPorMatricula(matricula) {
  const indice = alunos.findIndex((aluno) => aluno.matricula === matricula);
  if (indice === -1) {
    return false;
  }
  alunos.splice(indice, 1);
  return true;
}

export function listarTodos() {
  return alunos.map((aluno) => ({
    ...aluno,
    notas: [...aluno.notas],
  }));
}