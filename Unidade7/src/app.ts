import { Queue } from "./collections/Queue";
import { InMemoryRepository } from "./repositories/InMemoryRepository";
import { NumericBST } from "./trees/NumericBST";
import { UndirectedGraph } from "./graphs/UndirectedGraph";
import { AcademicResultCache } from "./cache/AcademicResultCache";
import { Estudante } from "./models/Estudante";
import { Chamado } from "./models/Chamado";

interface ResultadoConsulta {
  readonly matricula: string;
  readonly media: number;
  readonly consultadoEm: Date;
}

// 1. Repositórios (Map por InMemoryRepository)
const studentRepository = new InMemoryRepository<string, Estudante>();
const ticketRepository = new InMemoryRepository<number, Chamado>();

const estudantes: Estudante[] = [
  { matricula: "2026003", nome: "Carla Lima", curso: "TADS" },
  { matricula: "2026001", nome: "Ana Silva", curso: "TADS" },
  { matricula: "2026005", nome: "Diego Santos", curso: "Redes" },
  { matricula: "2026002", nome: "Bruno Souza", curso: "TADS" },
  { matricula: "2026004", nome: "Elisa Rocha", curso: "Redes" },
];

for (const estudante of estudantes) {
  studentRepository.save(estudante.matricula, estudante);
}

ticketRepository.save(101, {
  id: 101,
  descricao: "Conta bloqueada",
  status: "ABERTO",
});
ticketRepository.save(102, {
  id: 102,
  descricao: "Acesso ao laboratório",
  status: "EM_ATENDIMENTO",
});

const chamado101 = ticketRepository.findById(101);
console.log(
  chamado101
    ? `Chamado ${chamado101.id}: ${chamado101.descricao} [${chamado101.status}]`
    : "Chamado 101: não encontrado",
);

const chamado999 = ticketRepository.findById(999);
console.log(
  chamado999
    ? `Chamado ${chamado999.id}: ${chamado999.descricao} [${chamado999.status}]`
    : "Chamado 999: não encontrado",
);

// 2. Setores com Set
console.log("\n=== SETORES E SET ===");
const setores = new Set<string>([
  "PORTARIA",
  "PÁTIO",
  "DIATINF",
  "BIBLIOTECA",
  "LABORATÓRIOS",
  "AUDITÓRIO",
  "RESTAURANTE",
  "GINÁSIO",
]);
console.log(`Setores únicos: ${setores.size}`);
const tamanhoAntes = setores.size;
setores.add("DIATINF");
console.log(`Duplicar DIATINF alterou o tamanho? ${setores.size !== tamanhoAntes}`);

// 3. Índice BST
console.log("\n=== ÍNDICE BST ===");
const bst = new NumericBST();
for (const estudante of estudantes) {
  bst.insert(Number(estudante.matricula));
}
const duplicadaAceita = bst.insert(2026001);
console.log(`Matrículas em ordem: ${bst.inOrder().join(", ")}`);
console.log(`Altura: ${bst.height()}`);
console.log(`Contém 2026004? ${bst.contains(2026004)}`);
console.log(`Inserção duplicada aceita? ${duplicadaAceita}`);

// 4. Cache de consultas
console.log("\n=== CACHE ===");
const resultCache = new AcademicResultCache<string, ResultadoConsulta>();
let consultasFonte = 0;

function consultarResultado(matricula: string): ResultadoConsulta {
  const cached = resultCache.get(matricula);
  if (cached !== undefined) {
    return cached;
  }
  consultasFonte += 1;
  const resultado: ResultadoConsulta = {
    matricula,
    media: 8.4,
    consultadoEm: new Date(),
  };
  resultCache.set(matricula, resultado);
  return resultado;
}

const r1 = consultarResultado("2026001");
console.log(`Primeira consulta: média ${r1.media}`);
const r2 = consultarResultado("2026001");
console.log(`Segunda consulta: média ${r2.media}`);
console.log(`Consultas à fonte: ${consultasFonte}`);
console.log(`Métricas: ${JSON.stringify(resultCache.getMetrics())}`);
const invalidado = resultCache.invalidate("2026001");
console.log(`Cache invalidado? ${invalidado}`);
console.log(`Cache possui 2026001? ${resultCache.has("2026001")}`);

// 5. Grafo não dirigido e BFS
console.log("\n=== GRAFO E BFS ===");
const campusGraph = new UndirectedGraph<string>();
campusGraph.addVertex("GINÁSIO");
campusGraph.addEdge("PORTARIA", "PÁTIO");
campusGraph.addEdge("PÁTIO", "DIATINF");
campusGraph.addEdge("PÁTIO", "BIBLIOTECA");
campusGraph.addEdge("DIATINF", "LABORATÓRIOS");
campusGraph.addEdge("BIBLIOTECA", "AUDITÓRIO");
campusGraph.addEdge("AUDITÓRIO", "RESTAURANTE");
campusGraph.addEdge("RESTAURANTE", "PÁTIO");

const ordemBfs = campusGraph.breadthFirst("PORTARIA", new Queue<string>());
console.log(`Ordem BFS: ${ordemBfs.join(" -> ")}`);

const rotaExistente = campusGraph.shortestUnweightedPath(
  "PORTARIA",
  "LABORATÓRIOS",
  new Queue<string>(),
);
console.log(
  `Rota existente: ${rotaExistente ? rotaExistente.join(" -> ") : "não encontrada"}`,
);

const rotaInexistente = campusGraph.shortestUnweightedPath(
  "PORTARIA",
  "GINÁSIO",
  new Queue<string>(),
);
console.log(
  `Rota inexistente: ${rotaInexistente ? rotaInexistente.join(" -> ") : "não encontrada"}`,
);