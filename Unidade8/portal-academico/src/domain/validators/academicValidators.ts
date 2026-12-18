import { DomainError, InvalidEnrollmentError, SectorNotFoundError } from "../errors/DomainErrors";

export function normalizeEnrollment(rawEnrollment: string): string {
  const normalized = rawEnrollment.trim();
  if (!/^\d{7}$/.test(normalized)) {
    throw new InvalidEnrollmentError(normalized);
  }
  return normalized;
}

export function normalizeRequiredText(rawValue: string, fieldName: string): string {
  const normalized = rawValue.trim();
  if (normalized.length === 0) {
    throw new DomainError(`${fieldName} é obrigatório.`);
  }
  return normalized;
}

export function normalizeSectorCode(rawSector: string): string {
  const normalized = rawSector.trim().toUpperCase();
  if (normalized.length === 0) {
    throw new SectorNotFoundError(normalized);
  }
  return normalized;
}