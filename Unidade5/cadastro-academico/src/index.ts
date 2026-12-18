import type { Estudante } from "./types/estudante.js";

import type { Turma } from "./types/turma.js";

import type { Chamado } from "./types/chamado.js";

import {
    calcularMedia,
    buscarEstudantePorMatricula,
    cadastrarEstudante
} from "./services/estudanteService.js";

import {
    criarChamado,
    atualizarStatusChamado,
    listarChamados
} from "./services/chamadoService.js";

const estudantes: Estudante[] = [
    {
        matricula: "2026001",
        nome: "Ana Silva",
        curso: "TADS",
        ativo: true
    },

    {
        matricula: "2026002",
        nome: "Bruno Souza",
        curso: "TADS",
        ativo: true
    }
];

const turmas: Turma[] = [
    {
        codigo: "TADS-01",
        componente: "Sistemas Operacionais",
        estudantes: estudantes
    }
];

const chamados: Chamado[] = [];

console.log("MÉDIA DO ESTUDANTE:");

console.log(calcularMedia([7, 8, 9]));

console.log("\nBUSCA DE ESTUDANTE:");

console.log(
    buscarEstudantePorMatricula(
        estudantes,
        "2026001"
    )
);

console.log("\nNOVO CADASTRO:");

const novo = cadastrarEstudante(
    {
        nome: "Carlos Oliveira",
        matricula: "2026003"
    },
    "TADS",
    estudantes
);

console.log(novo);

console.log("\nNOVO CHAMADO:");

const chamado = criarChamado(
    1,
    "Problema no sistema acadêmico",
    "Não consigo acessar o sistema."
);

chamados.push(chamado);

console.log(chamado);

console.log("\nATUALIZAÇÃO DO CHAMADO:");

const chamadoAtualizado = atualizarStatusChamado(
    chamado,
    "EM_ATENDIMENTO"
);

console.log(chamadoAtualizado);

console.log("\nLISTA DE CHAMADOS:");

console.log(listarChamados(chamados));

console.log("\nTURMAS CADASTRADAS:");

console.log(turmas);