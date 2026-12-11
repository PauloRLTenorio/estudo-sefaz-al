import { AULAS_ANALISE } from './aulas-analise';
import { AULAS_DADOS } from './aulas-dados';
import { AULAS_IA } from './aulas-ia';
import { Area, Aula } from './types';

export const AREAS: Area[] = [
  { id: 'dados', nome: 'Banco de dados' },
  { id: 'analise', nome: 'Dados para decidir' },
  { id: 'ia', nome: 'Inteligência artificial' },
];

export const AULAS: Aula[] = [...AULAS_DADOS, ...AULAS_ANALISE, ...AULAS_IA];
export const AULA = new Map(AULAS.map((a) => [a.id, a]));
export { QUESTOES, QUESTAO } from './questoes';
export * from './types';
