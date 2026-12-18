import { configuracao } from "./config/configuracao.js";
import { Estudante } from "./models/Estudante.js";
import { Chamado } from "./models/Chamado.js";
import { Turma } from "./models/Turma.js";
import { FilaAtendimento } from "./models/FilaAtendimento.js";

console.log("=== Configuração ===", configuracao);

// 1. Dois estudantes, notas e médias
const ana = new Estudante("2026101", "Ana Clara", "Informática");
const bruno = new Estudante("2026102", "Bruno Lima", "Informática");

ana.adicionarNota(8.5);
ana.adicionarNota(9.0);
bruno.adicionarNota(7.0);
bruno.adicionarNota(6.5);

console.log("\n=== Estudantes ===");
console.log(ana.obterResumo());
console.log(bruno.obterResumo());

// 2. Turma e matrículas
const turma = new Turma("INFO.2M", "Programação Orientada a Objetos");
turma.matricular(ana, new Date("2026-08-01"), 95);
turma.matricular(bruno, new Date("2026-08-02"), 88);

console.log("\n=== Turma e Matriculados ===");
console.log(turma.listarMatriculados());

// 3. Chamados, fila FIFO, atendimento e finalização
const fila = new FilaAtendimento();
const chamado1 = new Chamado(1, "Problema no acesso ao laboratório", ana);
const chamado2 = new Chamado(2, "Dúvida sobre matrícula em disciplina", bruno);

fila.adicionar(chamado1);
fila.adicionar(chamado2);
console.log("\n=== Fila após adicionar 2 chamados ===", fila.obterResumo());

const proximo = fila.retirarProximo();
console.log("\n=== Próximo retirado (FIFO) ===", proximo?.obterResumo());
proximo?.iniciarAtendimento({ nome: "Marcos Técnico" });
console.log("Após iniciar atendimento:", proximo?.obterResumo());
proximo?.finalizar();
console.log("Após finalizar:", proximo?.obterResumo());

console.log("\n=== Estado final da fila e estado interno protegido ===");
console.log(fila.obterResumo());
console.log("Fila vazia ao retirar o restante?", fila.retirarProximo()?.obterResumo(), fila.retirarProximo());
console.log("Campo privado #notas fora da classe é undefined:", ana.notas);