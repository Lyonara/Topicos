import { QueryCache } from "../../cache/QueryCache";
import { Queue } from "../../collections/Queue";
import { Stack } from "../../collections/Stack";
import { createInitialCampusGraph, UndirectedGraph } from "../../graphs/UndirectedGraph";
import { NumericBST } from "../../trees/NumericBST";
import {
  DomainError,
  DuplicateEnrollmentError,
  SectorNotFoundError,
} from "../errors/DomainErrors";
import { NewStudentInput, Student } from "../models/Student";
import { Ticket } from "../models/Ticket";
import {
  normalizeEnrollment,
  normalizeRequiredText,
  normalizeSectorCode,
} from "../validators/academicValidators";

export interface NameChangeEntry {
  matricula: string;
  previousName: string;
}

export class AcademicPortalService {
  private readonly studentsById = new Map<string, Student>();
  private readonly enrollmentIndex = new NumericBST();
  private readonly courseCountCache = new QueryCache<string, number>();
  private readonly nameHistory = new Stack<NameChangeEntry>();
  private readonly ticketQueue = new Queue<Ticket>();
  private readonly campusGraph: UndirectedGraph;

  constructor(campusGraph: UndirectedGraph = createInitialCampusGraph()) {
    this.campusGraph = campusGraph;
  }

  registerStudent(input: NewStudentInput): Student {
    const matricula = normalizeEnrollment(input.matricula);
    const nome = normalizeRequiredText(input.nome, "Nome");
    const curso = normalizeRequiredText(input.curso, "Curso").toUpperCase();

    if (this.studentsById.has(matricula)) {
      throw new DuplicateEnrollmentError(matricula);
    }

    const numericId = Number(matricula);
    const student: Student = { matricula, nome, curso };

    this.studentsById.set(matricula, student);
    this.enrollmentIndex.insert(numericId);
    this.courseCountCache.invalidate(curso);

    return student;
  }

  findStudent(rawMatricula: string): Student | undefined {
    const matricula = normalizeEnrollment(rawMatricula);
    return this.studentsById.get(matricula);
  }

  updateStudentName(rawMatricula: string, rawNewName: string): Student {
    const matricula = normalizeEnrollment(rawMatricula);
    const newName = normalizeRequiredText(rawNewName, "Nome");

    const current = this.studentsById.get(matricula);
    if (!current) {
      throw new DomainError(`Estudante ${matricula} não encontrado.`);
    }

    this.nameHistory.push({ matricula, previousName: current.nome });
    const updated: Student = { ...current, nome: newName };
    this.studentsById.set(matricula, updated);
    return updated;
  }

  undoLastNameChange(): Student | undefined {
    const lastChange = this.nameHistory.pop();
    if (!lastChange) {
      return undefined;
    }

    const current = this.studentsById.get(lastChange.matricula);
    if (!current) {
      return undefined;
    }

    const restored: Student = { ...current, nome: lastChange.previousName };
    this.studentsById.set(lastChange.matricula, restored);
    return restored;
  }

  enqueueTicket(ticket: Ticket): void {
    this.ticketQueue.enqueue(ticket);
  }

  serveNextTicket(): Ticket | undefined {
    return this.ticketQueue.dequeue();
  }

  countStudentsByCourse(rawCourse: string): number {
    const normalizedCourse = rawCourse.trim().toUpperCase();
    if (this.courseCountCache.has(normalizedCourse)) {
      return this.courseCountCache.get(normalizedCourse)!;
    }

    let total = 0;
    for (const student of this.studentsById.values()) {
      if (student.curso.toUpperCase() === normalizedCourse) {
        total += 1;
      }
    }

    this.courseCountCache.set(normalizedCourse, total);
    return total;
  }

  findRoute(rawOrigin: string, rawDestination: string): string[] {
    const origin = normalizeSectorCode(rawOrigin);
    const destination = normalizeSectorCode(rawDestination);

    if (!this.campusGraph.hasVertex(origin)) {
      throw new SectorNotFoundError(origin);
    }
    if (!this.campusGraph.hasVertex(destination)) {
      throw new SectorNotFoundError(destination);
    }

    const route = this.campusGraph.shortestUnweightedPath(origin, destination);
    if (!route) {
      throw new DomainError(`Não há rota entre ${origin} e ${destination}.`);
    }

    return route;
  }

  findUnweightedPathOrNull(rawOrigin: string, rawDestination: string): string[] | null {
    const origin = normalizeSectorCode(rawOrigin);
    const destination = normalizeSectorCode(rawDestination);
    return this.campusGraph.shortestUnweightedPath(origin, destination);
  }

  getEnrollmentOrder(): number[] {
    return this.enrollmentIndex.inOrder();
  }

  getCacheMetrics() {
    return this.courseCountCache.getMetrics();
  }

  getStudentCount(): number {
    return this.studentsById.size;
  }

  getNameHistorySize(): number {
    return this.nameHistory.size();
  }
}