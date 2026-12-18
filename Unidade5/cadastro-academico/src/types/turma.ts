
export interface Turma {
    readonly codigo: string;
    componente: string;
    estudantes: Estudante[];
}

import type { Estudante } from "./estudante.js";