import { Type } from '@angular/core';
import { LabCrisp, LabAssociacao } from './mineracao';
import { LabPipeline, LabRepositorios, LabVs } from './dados';
import { LabApi, LabParadigmas, LabRag, LabTokens } from './ia';
import { LabIntegridade } from './integridade';
import { LabDendrograma, LabKmeans } from './kmeans';
import { LabConfusao, LabDiscretizacao, LabEscala, LabRegressao } from './metricas';
import { LabNormalizacao } from './normalizacao';
import { LabAtencao, LabAtivacao, LabCebola, LabDifusao, LabNeuronio, LabSaida } from './redes';
import { LabSqlGrupos, LabTransacao } from './sql';
import { LabFloresta, LabKnn, LabLogistica } from './supervisionado';

export interface Lab {
  id: string;
  aula: string;
  icone: string;
  titulo: string;
  faca: string;
  observe: string;
  comp: Type<unknown>;
}

export const LABS: Lab[] = [
  { id: 'integridade', aula: 'integridade', icone: '🔑', titulo: 'O banco aceita ou rejeita?', faca: 'Tente inserir cada contrato.', observe: 'Qual regra barra cada caso, e por que o NULL passa na chave estrangeira.', comp: LabIntegridade },
  { id: 'normalizacao', aula: 'normalizacao', icone: '🧩', titulo: 'Normalize passo a passo', faca: 'Avance da bagunça até a 3FN.', observe: 'Quantas linhas precisam mudar quando um nome muda, em cada forma.', comp: LabNormalizacao },
  { id: 'transacao', aula: 'sql', icone: '↩️', titulo: 'Apague sem medo (com ROLLBACK)', faca: 'Dê BEGIN, rode um DELETE sem WHERE e depois ROLLBACK.', observe: 'A diferença entre fazer isso com e sem transação aberta.', comp: LabTransacao },
  { id: 'sql-grupos', aula: 'sql', icone: '🗂️', titulo: 'Em qual gaveta fica o comando?', faca: 'Classifique cada comando.', observe: 'TRUNCATE e SELECT são os que mais confundem.', comp: LabSqlGrupos },
  { id: 'pipeline', aula: 'bi', icone: '🚚', titulo: 'ETL x ELT em movimento', faca: 'Escolha um e rode a carga.', observe: 'Em que momento o CPF é mascarado.', comp: LabPipeline },
  { id: 'repositorios', aula: 'repositorios', icone: '🏛️', titulo: 'Onde esse dado pode morar?', faca: 'Escolha um tipo de dado.', observe: 'Só um dos três repositórios é exigente na entrada.', comp: LabRepositorios },
  { id: 'vs', aula: 'bigdata', icone: '🌊', titulo: 'Qual V é esse?', faca: 'Ligue cada situação a um V.', observe: 'Veracidade, valor e viscosidade.', comp: LabVs },
  { id: 'associacao', aula: 'mineracao', icone: '🛒', titulo: 'Suporte e confiança no supermercado', faca: 'Monte a regra "quem comprou X também levou Y".', observe: 'O denominador muda: 10 no suporte, só as compras com X na confiança.', comp: LabAssociacao },
  { id: 'crispdm', aula: 'crispdm', icone: '🔄', titulo: 'O ciclo CRISP-DM', faca: 'Toque nas etapas e faça a avaliação reprovar.', observe: 'Para onde o projeto volta quando algo falha.', comp: LabCrisp },
  { id: 'escala', aula: 'preprocessamento', icone: '📏', titulo: 'O que um outlier faz com a escala', faca: 'Puxe o último valor até 400.', observe: 'Qual escala mantém os valores normais separados.', comp: LabEscala },
  { id: 'discretizacao', aula: 'preprocessamento', icone: '🪣', titulo: 'Discretize as idades', faca: 'Troque o método e o número de faixas.', observe: 'Largura fixa pode deixar faixas quase vazias; frequência fixa não.', comp: LabDiscretizacao },
  { id: 'tokens', aula: 'ia', icone: '🔤', titulo: 'Gere a resposta token por token', faca: 'Escolha o próximo token (ou o mais provável).', observe: 'O que acontece se um token pouco provável e errado for escolhido.', comp: LabTokens },
  { id: 'api', aula: 'abertura', icone: '🔌', titulo: 'Como a resposta volta pela API', faca: 'Compare as três formas.', observe: 'Quem toma a iniciativa de entregar o resultado.', comp: LabApi },
  { id: 'rag', aula: 'rag', icone: '📚', titulo: 'RAG por dentro', faca: 'Pergunte e avance os passos.', observe: 'Os trechos escolhidos são os mais próximos da pergunta no espaço.', comp: LabRag },
  { id: 'paradigmas', aula: 'ml', icone: '🎓', titulo: 'Qual é o paradigma?', faca: 'Classifique cada situação.', observe: 'Procure a pista: há rótulo? há recompensa? há modelo reaproveitado?', comp: LabParadigmas },
  { id: 'kmeans', aula: 'naosup', icone: '🎯', titulo: 'K-means: centroides em movimento', faca: 'Avance passo a passo, troque os centros iniciais, mude o K.', observe: 'Os grupos finais e o erro total podem mudar conforme o começo.', comp: LabKmeans },
  { id: 'dendrograma', aula: 'naosup', icone: '🌿', titulo: 'Corte o dendrograma', faca: 'Mova a linha de corte.', observe: 'Quanto mais baixo o corte, mais grupos.', comp: LabDendrograma },
  { id: 'knn', aula: 'sup', icone: '📍', titulo: 'KNN: pergunte aos vizinhos', faca: 'Arraste o ponto "?" e mude o K.', observe: 'O mesmo ponto pode mudar de classe quando K muda.', comp: LabKnn },
  { id: 'floresta', aula: 'sup', icone: '🌳', titulo: 'Floresta que vota x árvores em fila', faca: 'Compare bagging e boosting.', observe: 'Paralelo de um lado, sequência do outro.', comp: LabFloresta },
  { id: 'logistica', aula: 'sup', icone: '📈', titulo: 'Regressão logística classifica', faca: 'Mova a nota e o limiar.', observe: 'A curva dá uma probabilidade; o limiar vira classe.', comp: LabLogistica },
  { id: 'confusao', aula: 'metricas', icone: '🩺', titulo: 'Matriz de confusão ao vivo', faca: 'Mova o ponto de corte.', observe: 'Quando a revocação sobe, o que acontece com a precisão.', comp: LabConfusao },
  { id: 'regressao', aula: 'metricas', icone: '📉', titulo: 'A reta e seus erros', faca: 'Ajuste a reta e crie um ponto fora da curva.', observe: 'MSE e RMSE reagem muito mais ao erro grande que o MAE.', comp: LabRegressao },
  { id: 'neuronio', aula: 'redes', icone: '🧮', titulo: 'Monte um neurônio', faca: 'Mexa em entradas, pesos e viés.', observe: 'Quando o neurônio liga e quando fica desligado.', comp: LabNeuronio },
  { id: 'ativacao', aula: 'redes', icone: '〰️', titulo: 'Funções de ativação', faca: 'Troque a função e deslize a entrada.', observe: 'O que cada uma faz com valores negativos.', comp: LabAtivacao },
  { id: 'saida', aula: 'redes', icone: '🚪', titulo: 'A camada de saída', faca: 'Compare sigmoide, softmax e linear.', observe: 'Qual serve para 2 classes, várias classes e número.', comp: LabSaida },
  { id: 'difusao', aula: 'tiposredes', icone: '🌫️', titulo: 'Difusão: tirar o ruído', faca: 'Adicione ruído e depois gere.', observe: 'Gerar é o caminho inverso do treino.', comp: LabDifusao },
  { id: 'atencao', aula: 'tiposredes', icone: '👀', titulo: 'Para onde a atenção olha', faca: 'Toque numa palavra e troque de cabeça.', observe: 'Cada cabeça liga a palavra a coisas diferentes.', comp: LabAtencao },
  { id: 'cebola', aula: 'tiposredes', icone: '🧅', titulo: 'A cebola da IA', faca: 'Toque nas camadas e classifique os exemplos.', observe: 'O que está dentro do quê.', comp: LabCebola },
];

export const LAB = new Map(LABS.map((l) => [l.id, l]));
