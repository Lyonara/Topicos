export function normalizarDadosAluno(dados = {}) {
  return {
    matricula: String(dados.matricula ?? "").trim().toUpperCase(),
    nome: String(dados.nome ?? "").trim().replace(/\s+/g, " "),
    email: String(dados.email ?? "").trim().toLowerCase(),
    curso: String(dados.curso ?? "").trim().toUpperCase(),
    notas: Array.isArray(dados.notas) ? [...dados.notas] : [],
  };
}

export function emailTemFormatoMinimoValido(email) {
  if (typeof email !== "string" || email.length < 5) {
    return false;
  }
  const partes = email.split("@");
  if (partes.length !== 2 || !partes[0] || !partes[1]) {
    return false;
  }
  return partes[1].includes(".");
}

export function validarDadosAluno(dados) {
  const erros = [];

  if (!dados.matricula) {
    erros.push("A matrícula é obrigatória.");
  }

  if (!dados.nome || dados.nome.length < 3) {
    erros.push("O nome deve ter pelo menos 3 caracteres.");
  }

  if (!emailTemFormatoMinimoValido(dados.email)) {
    erros.push("O e-mail informado não possui um formato válido.");
  }

  if (!dados.curso) {
    erros.push("O curso é obrigatório.");
  }

  if (!Array.isArray(dados.notas)) {
    erros.push("As notas devem ser informadas em um array.");
  } else {
    const todasNotasValidas = dados.notas.every(
      (nota) => typeof nota === "number" && Number.isFinite(nota) && nota >= 0 && nota <= 10
    );
    if (!todasNotasValidas) {
      erros.push("Todas as notas devem ser números entre 0 e 10.");
    }
  }

  return erros;
}