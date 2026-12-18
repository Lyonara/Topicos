import { ArrayStack } from "../estruturas/ArrayStack.js";
import type { AlteracaoCampo } from "../dominio/AlteracaoCampo.js";

// Pilha responsável por armazenar o histórico de alterações.
const historico = new ArrayStack<AlteracaoCampo>();

// Registra uma nova alteração no formulário.
export function registrarAlteracao(alteracao: AlteracaoCampo): void {
    historico.push(alteracao);

    console.log("Alteração registrada:", alteracao);
}

// Desfaz a última alteração registrada.
export function desfazerAlteracao(): AlteracaoCampo | undefined {
    if (historico.isEmpty()) {
        console.log("Não existem alterações para desfazer.");
        return undefined;
    }

    const alteracao = historico.pop();

    console.log("Última alteração desfeita:", alteracao);

    return alteracao;
}

// Retorna a quantidade de alterações armazenadas.
export function quantidadeAlteracoes(): number {
    return historico.size();
}