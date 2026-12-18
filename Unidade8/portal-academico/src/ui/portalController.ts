import { DomainError } from "../domain/errors/DomainErrors";
import { AcademicPortalService } from "../domain/services/AcademicPortalService";

export function mountPortalController(service = new AcademicPortalService()): void {
  const statusRegion = document.querySelector<HTMLElement>("#status-region");
  const output = document.querySelector<HTMLElement>("#output");

  const showStatus = (message: string, kind: "success" | "error"): void => {
    if (!statusRegion) return;
    statusRegion.textContent = message;
    statusRegion.dataset.kind = kind;
  };

  const renderOutput = (payload: unknown): void => {
    if (!output) return;
    output.textContent = JSON.stringify(payload, null, 2);
  };

  const handleError = (error: unknown): void => {
    if (error instanceof DomainError) {
      showStatus(error.message, "error");
      return;
    }
    console.error("Erro inesperado no portal:", error);
    showStatus("Ocorreu um erro inesperado ao processar a solicitação.", "error");
  };

  document.querySelector<HTMLFormElement>("#register-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget as HTMLFormElement);
    try {
      const student = service.registerStudent({
        matricula: String(data.get("matricula") ?? ""),
        nome: String(data.get("nome") ?? ""),
        curso: String(data.get("curso") ?? ""),
      });
      showStatus(`Estudante ${student.matricula} cadastrado com sucesso.`, "success");
      renderOutput(student);
    } catch (error) {
      handleError(error);
    }
  });

  document.querySelector<HTMLFormElement>("#lookup-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget as HTMLFormElement);
    try {
      const student = service.findStudent(String(data.get("matricula") ?? ""));
      if (!student) {
        showStatus("Estudante não encontrado.", "error");
        renderOutput(null);
        return;
      }
      showStatus("Consulta concluída.", "success");
      renderOutput(student);
    } catch (error) {
      handleError(error);
    }
  });

  document.querySelector<HTMLButtonElement>("#undo-name-btn")?.addEventListener("click", () => {
    const restored = service.undoLastNameChange();
    if (!restored) {
      showStatus("Não há alterações de nome para desfazer.", "error");
      return;
    }
    showStatus("Última alteração de nome desfeita.", "success");
    renderOutput(restored);
  });

  document.querySelector<HTMLButtonElement>("#next-ticket-btn")?.addEventListener("click", () => {
    const ticket = service.serveNextTicket();
    if (!ticket) {
      showStatus("Nenhum chamado na fila.", "error");
      return;
    }
    showStatus(`Chamado #${ticket.id} em atendimento.`, "success");
    renderOutput(ticket);
  });

  document.querySelector<HTMLFormElement>("#course-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget as HTMLFormElement);
    try {
      const curso = String(data.get("curso") ?? "").trim().toUpperCase();
      const total = service.countStudentsByCourse(curso);
      showStatus(`Total em ${curso}: ${total}.`, "success");
      renderOutput({ curso, total, metrics: service.getCacheMetrics() });
    } catch (error) {
      handleError(error);
    }
  });

  document.querySelector<HTMLFormElement>("#route-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget as HTMLFormElement);
    try {
      const origem = String(data.get("origem") ?? "");
      const destino = String(data.get("destino") ?? "");
      const route = service.findRoute(origem, destino);
      showStatus("Rota encontrada.", "success");
      renderOutput({ route });
    } catch (error) {
      handleError(error);
    }
  });
}

if (typeof document !== "undefined") {
  mountPortalController();
}