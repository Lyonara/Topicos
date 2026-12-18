import type {
    Chamado,
    StatusChamado
} from "../types/chamado.js";

const statusValidos: StatusChamado[] = [
    "ABERTO",
    "EM_ATENDIMENTO",
    "FINALIZADO"
];

export function criarChamado(
    id: number,
    titulo: string,
    descricao: string
): Chamado {

    return {
        id,
        titulo,
        descricao,
        status: "ABERTO"
    };
}

export function atualizarStatusChamado(
    chamado: Chamado,
    novoStatus: StatusChamado
): Chamado | null {

    if (!statusValidos.includes(novoStatus)) {
        return null;
    }

    return {
        ...chamado,
        status: novoStatus
    };
}

export function listarChamados(
    chamados: Chamado[]
): Chamado[] {

    return chamados;
}