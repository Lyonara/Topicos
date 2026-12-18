import {
  DomainError,
  DuplicateEnrollmentError,
  InvalidEnrollmentError,
  SectorNotFoundError,
} from "./domain/errors/DomainErrors";
import { AcademicPortalService } from "./domain/services/AcademicPortalService";

function runStep(label: string, action: () => string): void {
  try {
    const detail = action();
    console.log(`[OK] ${label} -> ${detail}`);
  } catch (error: unknown) {
    if (error instanceof DomainError) {
      console.log(`[ERRO DE DOMÍNIO] ${label} -> ${error.name}: ${error.message}`);
      return;
    }
    console.error(`[FALHA INESPERADA] ${label}`, error);
    throw error;
  }
}

function main(): void {
  const service = new AcademicPortalService();

  console.log("=== Unidade 8 — Demonstração CLI (15 etapas) ===\n");

  runStep("1. Cadastrar 2026001 (Ana Silva, TADS)", () => {
    const student = service.registerStudent({
      matricula: "2026001",
      nome: "Ana Silva",
      curso: "TADS",
    });
    return `${student.matricula} (${student.nome}) | total=${service.getStudentCount()} | BST=${JSON.stringify(service.getEnrollmentOrder())}`;
  });

  runStep("2. Contar estudantes de ' tads '", () => {
    const total = service.countStudentsByCourse(" tads ");
    return `total=${total} | métricas=${JSON.stringify(service.getCacheMetrics())}`;
  });

  runStep("3. Repetir contagem de TADS (cache hit)", () => {
    const before = service.getCacheMetrics();
    const total = service.countStudentsByCourse("TADS");
    const after = service.getCacheMetrics();
    return `total=${total} | misses ${before.misses}->${after.misses} | hits ${before.hits}->${after.hits}`;
  });

  runStep("4. Tentar duplicar 2026001 ('Outra Pessoa')", () => {
    try {
      service.registerStudent({
        matricula: " 2026001 ",
        nome: "Outra Pessoa",
        curso: "TADS",
      });
      return "ERRO: duplicidade não foi rejeitada";
    } catch (error: unknown) {
      if (error instanceof DuplicateEnrollmentError) {
        const atual = service.findStudent("2026001");
        return `rejeitado (${error.enrollment}) | nome preservado=${atual?.nome} | total=${service.getStudentCount()}`;
      }
      throw error;
    }
  });

  runStep("5. Cadastrar 2026002 (Bruno Lima, TADS)", () => {
    const student = service.registerStudent({
      matricula: "2026002",
      nome: "Bruno Lima",
      curso: "TADS",
    });
    return `${student.matricula} cadastrado | cache TADS invalidado`;
  });

  runStep("6. Contar TADS novamente (recomputação)", () => {
    const total = service.countStudentsByCourse("TADS");
    return `total=${total} | métricas=${JSON.stringify(service.getCacheMetrics())}`;
  });

  runStep("7. Contar REDES (0) e repetir para acerto de cache", () => {
    const first = service.countStudentsByCourse("REDES");
    const before = service.getCacheMetrics();
    const second = service.countStudentsByCourse("redes");
    const after = service.getCacheMetrics();
    return `1ª=${first}, 2ª=${second} | hits ${before.hits}->${after.hits} | entries=${after.entries}`;
  });

  runStep("8. Cadastrar matrícula inválida 2026A03", () => {
    try {
      service.registerStudent({
        matricula: "2026A03",
        nome: "Inválido",
        curso: "TADS",
      });
      return "ERRO: matrícula inválida aceita";
    } catch (error: unknown) {
      if (error instanceof InvalidEnrollmentError) {
        return `rejeitado (${error.enrollment}) | BST=${JSON.stringify(service.getEnrollmentOrder())}`;
      }
      throw error;
    }
  });

  runStep("9. Consultar matrícula válida inexistente 9999999", () => {
    const found = service.findStudent("9999999");
    return `resultado=${String(found)} (ausência sem sucesso de cadastro)`;
  });

  runStep("10. Alterar nome para Ana Souza -> Ana Costa e desfazer 1x", () => {
    service.updateStudentName("2026001", "Ana Souza");
    service.updateStudentName("2026001", "Ana Costa");
    const restored = service.undoLastNameChange();
    return `nome=${restored?.nome} | pilhaRestante=${service.getNameHistorySize()}`;
  });

  runStep("11. Enfileirar chamados 101, 102, 103 e atender 4x", () => {
    service.enqueueTicket({ id: 101, descricao: "Conta bloqueada", status: "ABERTO" });
    service.enqueueTicket({ id: 102, descricao: "Acesso ao laboratório", status: "ABERTO" });
    service.enqueueTicket({ id: 103, descricao: "Wi-Fi", status: "ABERTO" });
    const atendidos = [
      service.serveNextTicket()?.id,
      service.serveNextTicket()?.id,
      service.serveNextTicket()?.id,
      service.serveNextTicket()?.id,
    ];
    return `atendidos=${JSON.stringify(atendidos)}`;
  });

  runStep("12. Rota PORTARIA -> LABORATÓRIOS", () => {
    const route = service.findRoute("PORTARIA", "LABORATÓRIOS");
    return `${route.join(" -> ")} (arestas=${route.length - 1})`;
  });

  runStep("13. Rota PORTARIA -> SETOR_ISOLADO", () => {
    const route = service.findUnweightedPathOrNull("PORTARIA", "SETOR_ISOLADO");
    return `resultado=${String(route)} (sem rota entre setores existentes)`;
  });

  runStep("14. Rota PORTARIA -> INEXISTENTE", () => {
    try {
      service.findRoute("PORTARIA", "INEXISTENTE");
      return "ERRO: setor inexistente não lançou erro";
    } catch (error: unknown) {
      if (error instanceof SectorNotFoundError) {
        return `lançou ${error.name} (${error.sector})`;
      }
      throw error;
    }
  });

  runStep("15. Percurso final da BST", () => {
    return JSON.stringify(service.getEnrollmentOrder());
  });
}

main();