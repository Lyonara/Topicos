export class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}

export class InvalidEnrollmentError extends DomainError {
  constructor(public readonly enrollment: string) {
    super(`Matrícula inválida: "${enrollment}". Deve conter exatamente 7 dígitos.`);
  }
}

export class DuplicateEnrollmentError extends DomainError {
  constructor(public readonly enrollment: string) {
    super(`A matrícula ${enrollment} já está cadastrada.`);
  }
}

export class SectorNotFoundError extends DomainError {
  constructor(public readonly sector: string) {
    super(`Setor não cadastrado: "${sector}".`);
  }
}