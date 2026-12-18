
export type DadosEstudanteEntrada = {
    nome?: unknown;
    matricula?: unknown;
};


export type ResultadoValidacao = {
    valido: boolean;
    erros: string[];
};

function isRecord(
    valor: unknown
): valor is Record<string, unknown> {

    return typeof valor === "object"
        && valor !== null
        && !Array.isArray(valor);
}


export function validarEstudante(
    dados: unknown
): ResultadoValidacao {

    const erros: string[] = [];

    if (!isRecord(dados)) {
        return {
            valido: false,
            erros: ["Os dados recebidos devem ser um objeto."]
        };
    }

    const entrada: DadosEstudanteEntrada = {
        nome: dados.nome,
        matricula: dados.matricula
    };

    if (
        typeof entrada.nome !== "string" ||
        !entrada.nome.trim()
    ) {
        erros.push("Nome obrigatório.");
    }

    if (
        typeof entrada.matricula !== "string" ||
        !entrada.matricula.trim()
    ) {
        erros.push("Matrícula obrigatória.");
    }

    return {
        valido: erros.length === 0,
        erros
    };
}