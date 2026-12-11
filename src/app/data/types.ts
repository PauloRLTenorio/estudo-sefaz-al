export interface Area {
  id: 'dados' | 'analise' | 'ia';
  nome: string;
}

export interface ItemTeste {
  texto: string;
  certo: boolean;
  porque: string;
}

export type Passo =
  | { tipo: 'texto'; titulo: string; html: string }
  | { tipo: 'lab'; lab: string }
  | { tipo: 'teste'; titulo?: string; itens: ItemTeste[] }
  | { tipo: 'questao'; id: string; intro?: string }
  | { tipo: 'resumo'; itens: string[] };

export interface Aula {
  id: string;
  num: number;
  area: Area['id'];
  titulo: string;
  curto: string;
  icone: string;
  em30s: string;
  minutos: number;
  destaque?: string;
  passos: Passo[];
  pegadinhas: string[];
  cartoes: [string, string][];
}

export interface Questao {
  id: string;
  aula: string;
  banca: string;
  texto: string;
  certo: boolean;
  porque: string;
  /** trecho do enunciado que decide a resposta (marcado depois de responder) */
  chave?: string;
  nota?: string;
}
