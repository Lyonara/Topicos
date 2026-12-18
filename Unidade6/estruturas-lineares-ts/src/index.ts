import {
    registrarAlteracao,
    desfazerAlteracao,
    quantidadeAlteracoes
} from "./aplicacoes/historicoFormulario.js";

import {
    adicionarChamado,
    atenderChamado,
    proximoChamado,
    quantidadeChamados
} from "./aplicacoes/filaChamados.js";

import {
    demonstrarShiftQueue,
    demonstrarIndexQueue,
    compararFilas
} from "./aplicacoes/comparacaoFilas.js";

import type { AlteracaoCampo } from "./dominio/AlteracaoCampo.js";
import type { Chamado } from "./dominio/Chamado.js";

// ======================================
// 1. HISTÓRICO DE ALTERAÇÕES DO FORMULÁRIO
// ======================================

console.log("\n========== HISTÓRICO DO FORMULÁRIO ==========");

const alteracao1: AlteracaoCampo = {
    campo: "nome",
    valorAnterior: "Ana",
    valorNovo: "Ana Silva"
};

const alteracao2: AlteracaoCampo = {
    campo: "cidade",
    valorAnterior: "Natal",
    valorNovo: "Recife"
};

registrarAlteracao(alteracao1);
registrarAlteracao(alteracao2);

console.log("Total de alterações:", quantidadeAlteracoes());

desfazerAlteracao();

console.log("Alterações restantes:", quantidadeAlteracoes());

// ======================================
// 2. FILA DE ATENDIMENTO DE CHAMADOS
// ======================================

console.log("\n========== FILA DE ATENDIMENTO ==========");

const chamado1: Chamado = {
    id: 101,
    descricao: "Problema de acesso ao sistema"
};

const chamado2: Chamado = {
    id: 102,
    descricao: "Erro no cadastro acadêmico"
};

const chamado3: Chamado = {
    id: 103,
    descricao: "Problema com matrícula"
};

adicionarChamado(chamado1);
adicionarChamado(chamado2);
adicionarChamado(chamado3);

console.log("Total de chamados:", quantidadeChamados());
console.log("Próximo chamado:", proximoChamado());

atenderChamado();

console.log("Chamados restantes:", quantidadeChamados());

// ======================================
// 3. COMPARAÇÃO ENTRE AS FILAS
// ======================================

console.log("\n========== COMPARAÇÃO ENTRE FILAS ==========");

demonstrarShiftQueue();
demonstrarIndexQueue();
compararFilas();

console.log("\n========== FIM DA EXECUÇÃO ==========");