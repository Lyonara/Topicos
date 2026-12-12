export function calcularMedia(notas = []) {
  if (!Array.isArray(notas) || notas.length === 0) {
    return 0;
  }
  const soma = notas.reduce((acumulador, nota) => acumulador + nota, 0);
  return soma / notas.length;
}

export function classificarSituacao(media, mediaMinima = 6) {
  return media >= mediaMinima ? "APROVADO" : "REPROVADO";
}

export function anexarMediaESituacao(aluno, mediaMinima = 6) {
  const media = calcularMedia(aluno.notas);
  const situacao = classificarSituacao(media, mediaMinima);

  return {
    ...aluno,
    notas: [...aluno.notas],
    media,
    situacao,
  };
}
