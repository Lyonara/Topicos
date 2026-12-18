export type StatusChamado = "ABERTO" | "EM_ATENDIMENTO" | "FINALIZADO";

export interface Chamado {
  readonly id: number;
  descricao: string;
  status: StatusChamado;
}