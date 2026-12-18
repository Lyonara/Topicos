export type TicketStatus = "ABERTO" | "EM_ATENDIMENTO" | "FINALIZADO";

export interface Ticket {
  readonly id: number;
  descricao: string;
  status: TicketStatus;
}