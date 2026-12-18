
export type StatusChamado =
    | "ABERTO"
    | "EM_ATENDIMENTO"
    | "FINALIZADO";


export interface Chamado {
    id: number;
    titulo: string;
    descricao: string;
    status: StatusChamado;
}