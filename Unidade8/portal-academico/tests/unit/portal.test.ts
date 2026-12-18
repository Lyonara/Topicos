import { describe, expect, test } from "vitest";
import { QueryCache } from "../../src/cache/QueryCache";
import { Queue } from "../../src/collections/Queue";
import { Stack } from "../../src/collections/Stack";
import {
  DuplicateEnrollmentError,
  InvalidEnrollmentError,
  SectorNotFoundError,
} from "../../src/domain/errors/DomainErrors";
import { AcademicPortalService } from "../../src/domain/services/AcademicPortalService";
import { createInitialCampusGraph } from "../../src/graphs/UndirectedGraph";
import { NumericBST } from "../../src/trees/NumericBST";

describe("Stack", () => {
  test("nova vazia, LIFO, peek sem remover e pop vazio", () => {
    const stack = new Stack<string>();
    expect(stack.isEmpty()).toBe(true);
    expect(stack.pop()).toBeUndefined();

    stack.push("A");
    stack.push("B");
    expect(stack.peek()).toBe("B");
    expect(stack.size()).toBe(2);
    expect(stack.pop()).toBe("B");
    expect(stack.pop()).toBe("A");
  });
});

describe("Queue", () => {
  test("nova vazia, FIFO, front, dequeue vazio, alternância e reutilização", () => {
    const queue = new Queue<number>();
    expect(queue.isEmpty()).toBe(true);
    expect(queue.dequeue()).toBeUndefined();

    queue.enqueue(101);
    queue.enqueue(102);
    expect(queue.front()).toBe(101);
    expect(queue.dequeue()).toBe(101);
    queue.enqueue(103);
    expect(queue.dequeue()).toBe(102);
    expect(queue.dequeue()).toBe(103);
    expect(queue.isEmpty()).toBe(true);

    for (let i = 0; i < 100; i += 1) {
      queue.enqueue(i);
      expect(queue.dequeue()).toBe(i);
    }
  });
});

describe("QueryCache e NumericBST", () => {
  test("cache armazena, invalida e preserva zero com has()", () => {
    const cache = new QueryCache<string, number>();
    cache.set("REDES", 0);
    expect(cache.has("REDES")).toBe(true);
    expect(cache.get("REDES")).toBe(0);
    expect(cache.invalidate("REDES")).toBe(true);
    expect(cache.has("REDES")).toBe(false);
  });

  test("BST rejeita duplicata, ordena e calcula altura em arestas", () => {
    const bst = new NumericBST();
    expect(bst.height()).toBe(-1);
    expect(bst.insert(2026003)).toBe(true);
    expect(bst.insert(2026003)).toBe(false);
    expect(bst.height()).toBe(0);
    expect(bst.inOrder()).toEqual([2026003]);
  });
});

describe("UndirectedGraph", () => {
  test("arestas duplicadas não duplicam vizinhos e BFS respeita isolado", () => {
    const graph = createInitialCampusGraph();
    graph.addEdge("PORTARIA", "PÁTIO");
    expect(graph.neighbors("PORTARIA")).toEqual(["PÁTIO"]);

    const route = graph.shortestUnweightedPath("PORTARIA", "LABORATÓRIOS");
    expect(route?.[0]).toBe("PORTARIA");
    expect(route?.at(-1)).toBe("LABORATÓRIOS");
    expect(route?.length).toBe(4);
    expect(graph.shortestUnweightedPath("PORTARIA", "SETOR_ISOLADO")).toBeNull();
  });
});

describe("AcademicPortalService — sequência obrigatória", () => {
  test("executa todas as etapas do desafio sem alterar estado em falhas", () => {
    const service = new AcademicPortalService();

    // 1. Cadastrar 2026001
    service.registerStudent({ matricula: "2026001", nome: "Ana Silva", curso: "TADS" });
    expect(service.getStudentCount()).toBe(1);
    expect(service.getEnrollmentOrder()).toEqual([2026001]);

    // 2 e 3. Contar TADS e repetir (cache hit)
    expect(service.countStudentsByCourse(" tads ")).toBe(1);
    const missesBefore = service.getCacheMetrics().misses;
    expect(service.countStudentsByCourse("TADS")).toBe(1);
    expect(service.getCacheMetrics().misses).toBe(missesBefore);

    // 4. Duplicidade
    expect(() =>
      service.registerStudent({ matricula: " 2026001 ", nome: "Outra Pessoa", curso: "TADS" }),
    ).toThrow(DuplicateEnrollmentError);
    expect(service.findStudent("2026001")?.nome).toBe("Ana Silva");
    expect(service.getStudentCount()).toBe(1);

    // 5 e 6. Cadastrar 2026002 e recomputar TADS
    service.registerStudent({ matricula: "2026002", nome: "Bruno Lima", curso: "TADS" });
    expect(service.countStudentsByCourse("TADS")).toBe(2);

    // 7. Contar REDES (0) e acertar cache
    expect(service.countStudentsByCourse("REDES")).toBe(0);
    expect(service.countStudentsByCourse("redes")).toBe(0);

    // 8. Matrícula inválida
    expect(() =>
      service.registerStudent({ matricula: "2026A03", nome: "Teste", curso: "TADS" }),
    ).toThrow(InvalidEnrollmentError);
    expect(service.getEnrollmentOrder()).toEqual([2026001, 2026002]);

    // 9. Consulta inexistente
    expect(service.findStudent("9999999")).toBeUndefined();

    // 10. Histórico de nomes (pilha)
    service.updateStudentName("2026001", "Ana Souza");
    service.updateStudentName("2026001", "Ana Costa");
    expect(service.undoLastNameChange()?.nome).toBe("Ana Souza");
    expect(service.getNameHistorySize()).toBe(1);

    // 11. Fila de chamados
    service.enqueueTicket({ id: 101, descricao: "A", status: "ABERTO" });
    service.enqueueTicket({ id: 102, descricao: "B", status: "ABERTO" });
    service.enqueueTicket({ id: 103, descricao: "C", status: "ABERTO" });
    expect(service.serveNextTicket()?.id).toBe(101);
    expect(service.serveNextTicket()?.id).toBe(102);
    expect(service.serveNextTicket()?.id).toBe(103);
    expect(service.serveNextTicket()).toBeUndefined();

    // 12, 13 e 14. Rotas
    const rota = service.findRoute("PORTARIA", "LABORATÓRIOS");
    expect(rota).toHaveLength(4);
    expect(service.findUnweightedPathOrNull("PORTARIA", "SETOR_ISOLADO")).toBeNull();
    expect(() => service.findRoute("PORTARIA", "INEXISTENTE")).toThrow(SectorNotFoundError);

    // 15. BST final
    expect(service.getEnrollmentOrder()).toEqual([2026001, 2026002]);
  });
});