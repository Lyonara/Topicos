import type { Estudante } from "../types/estudante.js";

import {
    validarEstudante
} from "../validacao/validarEstudante.js";


export function calcularMedia(
    notas: number[]
): number {

    if (notas.length === 0) {
        return 0;
    }

    const total = notas.reduce(
        (soma, nota) => soma + nota,
        0
    );

    return total / notas.length;
}

export function buscarEstudantePorMatricula(
    estudantes: Estudante[],
    matricula: string
): Estudante | null {

    const encontrado = estudantes.find(
        estudante => estudante.matricula === matricula
    );

    return encontrado ?? null;
}

export function cadastrarEstudante(
    dados: unknown,
    curso: string,
    estudantes: Estudante[]
): Estudante | null {

    const resultado = validarEstudante(dados);

    if (!resultado.valido) {
        console.log(resultado.erros);
        return null;
    }

    if (typeof dados !== "object" || dados === null) {
        return null;
    }

    if (!("nome" in dados) || !("matricula" in dados)) {
        return null;
    }

    if (
        typeof dados.nome !== "string" ||
        typeof dados.matricula !== "string"
    ) {
        return null;
    }

    const novoEstudante: Estudante = {
        nome: dados.nome.trim(),
        matricula: dados.matricula.trim(),
        curso: curso,
        ativo: true
    };

    const existe = buscarEstudantePorMatricula(
        estudantes,
        novoEstudante.matricula
    );

    if (existe !== null) {
        console.log("Matrícula já cadastrada.");
        return null;
    }

    estudantes.push(novoEstudante);

    return novoEstudante;
}