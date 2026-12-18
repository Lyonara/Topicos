export interface Student {
  readonly matricula: string;
  nome: string;
  curso: string;
}

export interface NewStudentInput {
  matricula: string;
  nome: string;
  curso: string;
}