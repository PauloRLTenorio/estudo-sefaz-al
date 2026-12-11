import { Aula } from './types';

export const AULAS_IA: Aula[] = [
  {
    id: 'ia', num: 10, area: 'ia', icone: '🤖', minutos: 12, destaque: 'Grande aposta',
    titulo: 'IA generativa: LLM, prompt, token e alucinação', curto: 'IA generativa',
    em30s: 'IA generativa cria conteúdo novo. O LLM gera token a token, por probabilidade. Alucinação é falsidade com cara de fato. Modelos fundacionais são IA subsimbólica.',
    passos: [
      {
        tipo: 'texto', titulo: 'O que é inteligência artificial',
        html: `<p>É uma área que junta computação, matemática (como álgebra linear) e conhecimento de negócio para criar ferramentas que <b>aprendem</b>, raciocinam, reconhecem padrões, decidem e, no fim das contas, <b>automatizam e aceleram processos</b>.</p>
<div class="caixa analogia"><b>Onde focar</b><p>IA é a parte mais promissora deste conteúdo para a prova: leve as aulas 10 a 18 muito a sério.</p></div>`,
      },
      {
        tipo: 'texto', titulo: 'Generativa, multimodal, fundacional',
        html: `<p><b>IA generativa</b> é a que <b>cria</b> conteúdo novo: texto, imagem, áudio, vídeo, dados. O contraponto é a IA <b>discriminativa</b>, que só classifica ou prevê (ex.: "é spam ou não?").</p>
<p>Cada tipo de conteúdo é um <b>modal</b>. IA <b>multimodal</b> entende e gera mais de um (você manda texto, imagem ou áudio e recebe qualquer um deles).</p>
<p><b>LLM</b> (<i>Large Language Model</i>) é o modelo de linguagem de grande porte. <b>Modelos fundacionais</b> são modelos pré-treinados com volumes massivos de dados, que servem de base para muitas tarefas: GPT, Gemini, Claude.</p>`,
      },
      {
        tipo: 'texto', titulo: 'Explicabilidade',
        html: `<p>É a capacidade de <b>explicar por que</b> o modelo decidiu daquele jeito: quais fatores pesaram.</p>
<ul class="fluxo"><li><b>Mais explicável</b><br>árvore de decisão, modelos simples</li><li><b>Menos explicável</b><br>aprendizado profundo</li></ul>
<p>Quanto mais complexo o modelo, mais difícil explicar. Por isso, quando a decisão atinge o <b>contribuinte</b>, prefere-se modelo explicável, como a árvore de decisão.</p>`,
      },
      {
        tipo: 'texto', titulo: 'Prompt e token',
        html: `<p><b>Prompt</b> é a entrada: o conjunto de instruções que você manda ao modelo.</p>
<p>O modelo quebra o texto em <b>tokens</b>: pedaços que podem ser uma palavra, parte de palavra, várias palavras juntas ou um sinal de pontuação.</p>
<p>Ele é um modelo <b>autorregressivo e iterativo de geração de tokens</b> (a banca usa exatamente esses termos): olha o <b>contexto</b> (treinamento, conversa, prompt), calcula uma distribuição de probabilidades, escolhe o próximo token, junta ao contexto e repete, até um token de parada ou o limite.</p>
<div class="caixa cuidado"><b>⚠ Token não é palavra</b><p>Algumas questões simplificam "um token equivale a uma palavra". Tecnicamente está errado, mas fique atento ao contexto da frase.</p></div>`,
      },
      { tipo: 'lab', lab: 'tokens' },
      {
        tipo: 'texto', titulo: 'Alucinação',
        html: `<p><b>Alucinação</b> é uma informação <b>falsa ou inventada, apresentada como fato</b>. Parece verdadeira e engana.</p>
<p>Por que acontece: o modelo é <b>probabilístico</b>; há falhas e <b>vieses</b> de treinamento (como representação desproporcional nos dados); e o <b>prompt ambíguo</b> também atrapalha.</p>
<p>O principal remédio, que veremos em seguida, é o <b>RAG</b>.</p>`,
      },
      { tipo: 'questao', id: 'q12', intro: 'Definição de prompt, do jeito que a banca escreve.' },
      {
        tipo: 'texto', titulo: 'Simbólica x subsimbólica',
        html: `<div class="grade">
<div><b>IA simbólica</b>Conhecimento <b>explícito</b>: regras e símbolos definidos por pessoas. Mais determinística. Ex.: sistema especialista.</div>
<div><b>IA subsimbólica</b>Modelos <b>matemáticos e estatísticos</b> que aprendem dos dados. Estocástica. É a dos <b>modelos fundacionais</b>.</div>
</div>
<div class="caixa analogia"><b>Em uma frase</b><p>Simbólica: alguém escreveu a regra. Subsimbólica: o modelo achou o padrão sozinho.</p></div>`,
      },
      { tipo: 'questao', id: 'q13', intro: 'A frase descreve um dos dois mundos. Qual? É o dos foundation models?' },
      { tipo: 'resumo', itens: ['Generativa cria; discriminativa classifica.', 'Prompt = instruções. Token = pedaço de texto.', 'Geração autorregressiva e iterativa, token a token.', 'Alucinação = falso apresentado como fato.', 'Fundacionais = subsimbólicos.'] },
    ],
    pegadinhas: ['Modelo fundacional NÃO é baseado em regras escritas.', 'Token pode ser menor ou maior que uma palavra.', 'Alucinação não é "o modelo travar": é afirmar o falso.'],
    cartoes: [
      ['O que é modelo fundacional?', 'Modelo pré-treinado em dados massivos, base para várias tarefas.'],
      ['O que é IA multimodal?', 'Entende e gera mais de um tipo de mídia (texto, imagem, áudio, vídeo).'],
      ['O que é token?', 'Unidade em que o texto é dividido: palavra, parte de palavra, pontuação.'],
      ['O que é alucinação?', 'Informação falsa ou inventada apresentada como fato.'],
      ['Simbólica x subsimbólica?', 'Regras explícitas x modelos matemáticos que aprendem dos dados.'],
      ['O que é explicabilidade?', 'Capacidade de explicar por que o modelo tomou a decisão.'],
    ],
  },
  {
    id: 'abertura', num: 11, area: 'ia', icone: '🔓', minutos: 7,
    titulo: 'Modelos abertos e fechados, e integração por API', curto: 'Abertura e API',
    em30s: 'Fechado: não há acesso a pesos nem dados. Peso aberto: só os pesos. Open source: código aberto. APIs integram sistemas; a resposta chega por conexão, polling ou webhook.',
    passos: [
      {
        tipo: 'texto', titulo: 'Quão aberto é o modelo',
        html: `<p><b>Pesos</b> são os números aprendidos no treinamento (as "conexões" da rede).</p>
<div class="rola"><table>
<tr><th>Tipo</th><th>O que você recebe</th></tr>
<tr><td><b>Fechado</b></td><td>Nada de pesos, código ou dados: só usa uma aplicação ou API que roda o modelo (GPT, Claude).</td></tr>
<tr><td><b>Peso aberto</b> (<i>open weight</i>)</td><td>Os pesos são publicados, mas não o código completo nem os dados de treino.</td></tr>
<tr><td><b>Código aberto</b> (<i>open source</i>)</td><td>Todo o código do modelo e a indicação dos dados usados no treino (não é obrigatório entregar os dados em si).</td></tr>
</table></div>`,
      },
      {
        tipo: 'texto', titulo: 'API: a ponte entre sistemas',
        html: `<p>Quando você conversa no aplicativo do fornecedor, não está usando a API diretamente. Quando o <b>seu sistema</b> (por exemplo, o SEI, usado para processos no setor público) precisa pedir algo ao modelo, ele usa uma <b>API</b>.</p>
<div class="caixa analogia"><b>O garçom</b><p>Você faz o pedido ao garçom, ele leva à cozinha, a cozinha prepara e o garçom traz de volta. A API é o garçom.</p></div>
<p>Como a resposta pode voltar:</p>
<div class="grade">
<div><b>Conexão aberta</b>Você espera na linha até a resposta chegar.</div>
<div><b>Polling</b>Você pergunta de tempos em tempos: "já está pronto?".</div>
<div><b>Webhook</b>Quando fica pronto, o outro sistema <b>avisa você</b>, de forma assíncrona.</div>
</div>`,
      },
      { tipo: 'lab', lab: 'api' },
      { tipo: 'questao', id: 'q14', intro: 'Leia com atenção: a frase diz como se acessa um modelo fechado. Ela diz "somente"?' },
      {
        tipo: 'teste', itens: [
          { texto: 'Um modelo de peso aberto necessariamente publica os dados de treinamento.', certo: false, porque: 'Peso aberto entrega os pesos, não os dados nem todo o código.' },
          { texto: 'No webhook, o sistema que processou a requisição envia o resultado ao solicitante.', certo: true, porque: 'Quem foi chamado avisa quando termina.' },
        ],
      },
      { tipo: 'resumo', itens: ['Fechado, peso aberto, código aberto.', 'API integra o modelo a sistemas institucionais.', 'Polling: eu pergunto. Webhook: me avisam.'] },
    ],
    pegadinhas: ['Peso aberto ≠ open source.', 'Modelo fechado não é acessado só por API.', 'Polling x webhook: quem toma a iniciativa de avisar.'],
    cartoes: [
      ['Peso aberto entrega o quê?', 'Os pesos do modelo, sem os dados de treino nem todo o código.'],
      ['Polling x webhook?', 'Polling: o cliente pergunta de tempos em tempos. Webhook: o servidor avisa quando termina.'],
    ],
  },
  {
    id: 'rag', num: 12, area: 'ia', icone: '📚', minutos: 10, destaque: 'Aposta forte',
    titulo: 'RAG: geração aumentada por recuperação', curto: 'RAG',
    em30s: 'RAG busca trechos numa base (por significado) e os anexa ao prompt. Atualiza o conhecimento sem retreinar e reduz alucinação. Precisa de um sistema de recuperação.',
    passos: [
      {
        tipo: 'texto', titulo: 'O problema que o RAG resolve',
        html: `<p>Um modelo só sabe o que viu no treinamento (ou o que lhe mostram na hora). Pergunte o texto de um artigo de lei que ele não viu: ele não sabe, e pode inventar.</p>
<p>Retreinar o modelo a cada lei nova é <b>caro, demorado e difícil</b>. O <b>RAG</b> (<i>Retrieval-Augmented Generation</i>) resolve de outro jeito: <b>busca</b> a informação numa base e a <b>entrega junto com a pergunta</b>.</p>
<div class="caixa analogia"><b>Anexos de um e-mail</b><p>Antes de a pergunta chegar ao modelo, o sistema anexa os trechos relevantes, como anexos num e-mail.</p></div>`,
      },
      {
        tipo: 'texto', titulo: 'Preparando a base',
        html: `<ol>
<li>Juntam-se os documentos: leis, manuais, decisões administrativas.</li>
<li><b>Chunking</b>: dividir em trechos (uma lei por artigos ou seções), com <b>sobreposição</b> (<i>overlap</i>) para não cortar a ligação entre as partes.</li>
<li><b>Embedding</b>: um modelo transforma cada trecho num <b>vetor</b> que representa o <b>significado</b>.</li>
<li>Os vetores vão para um <b>banco vetorial</b>.</li>
</ol>
<div class="caixa"><b>O que é "dimensão"</b><p>Cada número do vetor mede uma característica do texto. Nós enxergamos 3 dimensões; o computador trabalha com centenas. Essas características não são nomeáveis por uma pessoa: são da máquina.</p></div>`,
      },
      {
        tipo: 'texto', titulo: 'Na hora da pergunta',
        html: `<ul class="fluxo"><li><b>1.</b> O prompt passa pelo <b>mesmo</b> modelo de embedding</li><li><b>2.</b> Vira um ponto no espaço</li><li><b>3.</b> Recuperam-se os trechos <b>próximos</b></li><li><b>4.</b> Pergunta + trechos vão ao LLM</li></ul>
<p>Essa é a <b>busca semântica</b> (por significado). Somada à busca por palavras (textual), vira <b>busca híbrida</b>, a mais usada.</p>
<p>Resultado: resposta atualizada, mais precisa e com <b>menos alucinação</b>, sem retreinar. É muito usado em administração tributária e no Judiciário: um chatbot da Fazenda consultando a base de legislação.</p>`,
      },
      { tipo: 'lab', lab: 'rag' },
      { tipo: 'questao', id: 'q15', intro: 'A aposta clássica: começo verdadeiro, final falso. Ache a virada.' },
      {
        tipo: 'teste', itens: [
          { texto: 'No RAG, o modelo é retreinado a cada nova consulta com os documentos recuperados.', certo: false, porque: 'Não há retreino: os trechos entram no prompt.' },
          { texto: 'O chunking pode usar sobreposição entre trechos vizinhos para preservar contexto.', certo: true, porque: 'É o overlap.' },
          { texto: 'A busca híbrida combina busca semântica e busca textual.', certo: true, porque: 'Significado mais palavras exatas.' },
        ],
      },
      { tipo: 'resumo', itens: ['Base → chunking → embedding → banco vetorial.', 'Pergunta → mesmo embedding → busca → prompt ampliado → LLM.', 'Atualiza sem retreinar e reduz alucinação.', 'Depende de um sistema de recuperação integrado.'] },
    ],
    pegadinhas: ['O LLM sozinho NÃO acessa dados externos.', 'RAG não é retreinamento (nem fine-tuning).', 'RAG reduz alucinação, não a elimina.'],
    cartoes: [
      ['O que é RAG?', 'Geração aumentada por recuperação: busca trechos e os anexa ao prompt.'],
      ['O que é chunking?', 'Dividir documentos em trechos, normalmente com sobreposição.'],
      ['O que é embedding?', 'Representação do significado de um texto como vetor de números.'],
      ['O que é busca híbrida?', 'Busca semântica combinada com busca textual.'],
    ],
  },
  {
    id: 'ml', num: 13, area: 'ia', icone: '🎓', minutos: 10,
    titulo: 'Machine learning: treino, inferência e paradigmas', curto: 'Aprendizado de máquina',
    em30s: 'Desenvolvimento usa dados conhecidos; inferência usa dados novos. Supervisionado tem rótulo; não supervisionado não tem; reforço aprende por recompensa.',
    passos: [
      {
        tipo: 'texto', titulo: 'Dois momentos',
        html: `<p><b>Machine learning</b> cria ferramentas que <b>aprendem com dados</b> para classificar, prever, agrupar, reduzir dimensões e apoiar decisões.</p>
<div class="grade">
<div><b>Desenvolvimento</b>Pré-processar, programar, treinar e validar. Só com dados <b>conhecidos</b>, mesmo separando uma parte para validar (<i>split</i>) ou usando validação cruzada.</div>
<div><b>Inferência</b>O modelo em <b>produção</b>, trabalhando com dados <b>novos</b>.</div>
</div>`,
      },
      {
        tipo: 'texto', titulo: 'Data leakage: o modelo que cola',
        html: `<p><b>Vazamento de dados</b>: o modelo tem acesso, na construção, a uma informação que <b>não teria</b> na hora de prever (por exemplo, os dados de validação). Os resultados ficam ótimos no teste e ilusórios na vida real.</p>
<div class="caixa analogia"><b>A prova vazada</b><p>É o aluno que viu o gabarito antes: a nota é alta, mas não mede o que ele sabe.</p></div>`,
      },
      { tipo: 'questao', id: 'p106', intro: 'Use a analogia da prova vazada.' },
      {
        tipo: 'texto', titulo: 'Os paradigmas de aprendizado',
        html: `<div class="rola"><table>
<tr><th>Paradigma</th><th>Como aprende</th><th>Serve para</th></tr>
<tr><td><b>Supervisionado</b></td><td>Dados <b>rotulados</b> (entrada + resposta certa)</td><td>Classificação e regressão</td></tr>
<tr><td><b>Não supervisionado</b></td><td>Dados <b>sem rótulo</b>, buscando padrões</td><td>Agrupamento, redução de dimensionalidade, anomalias, associação</td></tr>
<tr><td><b>Por reforço</b></td><td>Um agente tenta, erra e acerta, <b>maximizando a recompensa</b>; treina com as próprias ações</td><td>Decisões em sequência (jogos, robôs)</td></tr>
</table></div>
<p>Derivados:</p>
<ul>
<li><b>Autossupervisionado</b>: o próprio modelo gera os rótulos a partir dos dados.</li>
<li><b>Semissupervisionado</b>: poucos dados rotulados e muitos sem rótulo, com <b>pseudorrotulagem</b>.</li>
<li><b>Transfer learning</b>: reaproveita um modelo pré-treinado em nova tarefa ou domínio.</li>
</ul>
<div class="caixa"><b>Rotular</b><p>Mandar uma foto e dizer "é um cachorro" é rotular. Com rótulos, o aprendizado é supervisionado.</p></div>`,
      },
      { tipo: 'lab', lab: 'paradigmas' },
      { tipo: 'questao', id: 'q16', intro: 'Frase comprida: julgue as duas metades separadamente.' },
      { tipo: 'resumo', itens: ['Desenvolvimento (dados conhecidos) x inferência (dados novos).', 'Data leakage: informação que não deveria estar lá → otimismo falso.', 'Supervisionado, não supervisionado, reforço.', 'Auto, semi e transfer learning.'] },
    ],
    pegadinhas: ['Data leakage deixa o resultado OTIMISTA demais.', 'Reforço não usa rótulos: usa recompensa.', 'Semi ≠ auto supervisionado.'],
    cartoes: [
      ['O que é inferência?', 'O modelo treinado trabalhando em produção, com dados novos.'],
      ['O que é data leakage?', 'Usar na construção informação indisponível na hora da previsão; infla o desempenho.'],
      ['O que é aprendizado por reforço?', 'Agente aprende por tentativa e erro, maximizando recompensa.'],
      ['O que é aprendizado semissupervisionado?', 'Poucos rotulados + muitos sem rótulo, com pseudorrotulagem.'],
      ['O que é transfer learning?', 'Reaproveitar um modelo pré-treinado em nova tarefa ou domínio.'],
    ],
  },
  {
    id: 'naosup', num: 14, area: 'ia', icone: '🫧', minutos: 14,
    titulo: 'Algoritmos não supervisionados (e o k-means)', curto: 'Não supervisionados',
    em30s: 'K-means: escolhe K centros, atribui cada ponto ao mais próximo, recalcula e repete até convergir. Há ainda hierárquico, DBSCAN, Apriori, PCA e Isolation Forest.',
    passos: [
      {
        tipo: 'texto', titulo: 'K-means, passo a passo',
        html: `<p>Agrupa os dados em <b>K grupos</b> (você escolhe K antes). É <b>iterativo</b>:</p>
<ol>
<li><b>Inicialização</b>: colocar K centros iniciais.</li>
<li><b>Atribuição</b>: calcular a distância de cada ponto a cada <b>centroide</b> (considerando todas as dimensões) e dar ao ponto o grupo do mais próximo.</li>
<li><b>Atualização</b>: mover cada centroide para o <b>meio</b> do seu grupo.</li>
<li>Repetir 2 e 3 até a <b>convergência</b>: quase nada (ou nada) muda.</li>
</ol>
<div class="caixa cuidado"><b>⚠ Os centros iniciais importam</b><p>Começar em pontos diferentes pode dar grupos diferentes e demorar mais para convergir. Já foi bastante cobrado.</p></div>
<p>O <b>centroide</b> não é um dado fixo: é uma posição calculada, que muda a cada rodada.</p>
<p>Para comparar resultados, usa-se o <b>WCSS</b>: a soma das distâncias (ao quadrado) de cada ponto ao seu centro. Quanto menor, mais compactos os grupos.</p>`,
      },
      { tipo: 'lab', lab: 'kmeans' },
      { tipo: 'questao', id: 'q17', intro: 'Agora que você viu o algoritmo rodando, repare em quais distâncias ele mede.' },
      {
        tipo: 'texto', titulo: 'Os outros não supervisionados',
        html: `<div class="grade">
<div><b>Agrupamento hierárquico</b><b>Aglomerativo</b>: parte de cada ponto e vai juntando. <b>Divisivo</b>: parte de um grupo só e vai dividindo. Desenhado num <b>dendrograma</b>.</div>
<div><b>DBSCAN</b>Agrupa por <b>densidade</b>. Ótimo com ruído e grupos de formato irregular.</div>
<div><b>Apriori e FP-Growth</b>Regras de associação: Apriori para bases pequenas, FP-Growth para grandes.</div>
<div><b>PCA</b>Reduz <b>dimensões</b>: cria os <b>componentes principais</b>, nas direções de <b>maior variância</b>, ortogonais entre si.</div>
<div><b>Isolation Forest</b>Detecção de <b>anomalias</b>.</div>
</div>
<div class="caixa analogia"><b>Descritivos</b><p>Não supervisionados são chamados de <b>descritivos</b>: servem principalmente para explorar e descrever os dados.</p></div>`,
      },
      { tipo: 'lab', lab: 'dendrograma' },
      {
        tipo: 'teste', itens: [
          { texto: 'No k-means, o número de grupos é descoberto pelo próprio algoritmo.', certo: false, porque: 'K é definido antes.' },
          { texto: 'O DBSCAN é indicado para dados com ruído e grupos de formatos arbitrários.', certo: true, porque: 'Ele se baseia em densidade.' },
          { texto: 'O PCA é uma técnica de classificação supervisionada.', certo: false, porque: 'É redução de dimensionalidade, não supervisionada.' },
        ],
      },
      { tipo: 'resumo', itens: ['K-means: inicializa, atribui, recalcula, repete.', 'Centros iniciais influenciam o resultado.', 'Hierárquico (dendrograma), DBSCAN (densidade), PCA (variância), Isolation Forest (anomalias).'] },
    ],
    pegadinhas: ['K-means atribui pela distância do PONTO ao centroide.', 'Aglomerativo sobe (junta); divisivo desce (separa).', 'KNN é supervisionado; K-means não. Não confunda o K.'],
    cartoes: [
      ['Passos do k-means?', 'Inicializar K centros, atribuir ao mais próximo, recalcular centros, repetir até convergir.'],
      ['O que é convergência no k-means?', 'Quando os grupos (e centros) quase não mudam mais.'],
      ['Aglomerativo x divisivo?', 'Aglomerativo une observações; divisivo separa um grupo único.'],
      ['Quando usar DBSCAN?', 'Dados ruidosos e grupos de formato irregular (densidade).'],
      ['O que o PCA preserva?', 'A maior variância dos dados, com menos dimensões.'],
      ['Algoritmo para anomalias?', 'Isolation Forest.'],
    ],
  },
  {
    id: 'sup', num: 15, area: 'ia', icone: '🌳', minutos: 14,
    titulo: 'Algoritmos supervisionados', curto: 'Supervisionados',
    em30s: 'Classificação prevê classe; regressão prevê número. KNN, árvore, random forest (bagging, paralelo), boosting (sequencial), Naive Bayes, SVM, regressão linear e logística.',
    passos: [
      {
        tipo: 'texto', titulo: 'Classificar ou regredir',
        html: `<div class="grade">
<div><b>Classificação</b>Prever uma <b>classe</b>: spam ou não spam.</div>
<div><b>Regressão</b>Prever um <b>valor</b>: quanto será arrecadado.</div>
</div>
<p>Supervisionados são <b>preditivos</b> (e apoiam até análises prescritivas).</p>`,
      },
      {
        tipo: 'texto', titulo: 'KNN e árvore de decisão',
        html: `<p><b>KNN</b> (K vizinhos mais próximos): olha os K pontos mais próximos. Para classificar, vence a classe que mais aparece; para regredir, usa a <b>média</b>.</p>
<p><b>Árvore de decisão</b>: uma pergunta em cada nó ("tamanho maior que 10 cm?") até chegar a uma folha. Serve para classificação e regressão, é muito explicável, mas tem forte tendência ao <b>overfitting</b>.</p>`,
      },
      { tipo: 'lab', lab: 'knn' },
      {
        tipo: 'texto', titulo: 'Random forest x boosting',
        html: `<p><b>Random forest</b> usa <b>bagging</b> (<i>bootstrap aggregating</i>):</p>
<ol>
<li>criam-se várias <b>reamostras</b> do mesmo tamanho da base, <b>com reposição</b> (por isso umas observações se repetem e outras ficam de fora);</li>
<li>uma árvore por amostra, todas <b>em paralelo</b> (com sorteio de atributos);</li>
<li>o resultado sai por <b>voto majoritário</b> (classificação) ou <b>média</b> (regressão).</li>
</ol>
<p><b>Boosting</b> (como o <b>XGBoost</b>): árvores <b>em sequência</b>, cada uma corrigindo os erros das anteriores.</p>
<div class="caixa cuidado"><b>⚠ A troca</b><p>A floresta reduz o overfitting, mas perde <b>explicabilidade</b> e custa mais computação.</p></div>`,
      },
      { tipo: 'lab', lab: 'floresta' },
      { tipo: 'questao', id: 'q18', intro: 'Lembre da votação das árvores.' },
      {
        tipo: 'texto', titulo: 'Naive Bayes e SVM',
        html: `<p><b>Naive Bayes</b>: só <b>classificação</b>, pelo teorema de Bayes. É "ingênuo" (<i>naive</i>) porque supõe que os <b>atributos são independentes entre si</b>, dada a classe. Funciona bem com poucos dados.</p>
<p><b>SVM</b> (máquina de vetores de suporte): traça o <b>hiperplano</b> de maior margem entre as classes, usando <b>kernel</b> quando não dá para separar com uma reta. É principalmente de classificação binária (também faz regressão); com várias classes, combina vários SVMs, aos pares.</p>`,
      },
      {
        tipo: 'texto', titulo: 'Regressão linear x logística',
        html: `<p><b>Regressão linear</b>: prevê um <b>número</b> a partir da relação entre as variáveis independentes e a variável-alvo.</p>
<p><b>Regressão logística</b>: apesar do nome, <b>classifica</b>, principalmente em duas classes. Usa a função <b>sigmoide</b> (a curva em "S") e um <b>limiar</b>: abaixo de 0,5, classe 0; acima, classe 1.</p>`,
      },
      { tipo: 'lab', lab: 'logistica' },
      {
        tipo: 'texto', titulo: 'Overfitting: decorar não é aprender',
        html: `<div class="grade">
<div><b>Overfitting</b>Erro baixo no treino, alto no teste. Decorou e generaliza mal.</div>
<div><b>Underfitting</b>Erro alto nos dois. Nem aprendeu o padrão.</div>
</div>`,
      },
      { tipo: 'questao', id: 'p108', intro: 'Compare com a definição de overfitting acima.' },
      {
        tipo: 'teste', itens: [
          { texto: 'A regressão logística é usada para prever valores contínuos.', certo: false, porque: 'Apesar do nome, é de classificação.' },
          { texto: 'No bagging os modelos são treinados em sequência, cada um corrigindo o anterior.', certo: false, porque: 'Isso é boosting. Bagging é paralelo.' },
          { texto: 'Naive Bayes supõe independência entre os atributos, dada a classe.', certo: true, porque: 'Daí o "ingênuo".' },
        ],
      },
      { tipo: 'resumo', itens: ['KNN: vizinhos. Árvore: perguntas (overfitting).', 'Random forest: bagging, paralelo. XGBoost: boosting, sequencial.', 'Naive Bayes: independência. SVM: hiperplano.', 'Logística classifica; linear regride.'] },
    ],
    pegadinhas: ['Regressão LOGÍSTICA = classificação.', 'Bagging = paralelo; boosting = sequencial.', 'XGBoost não é uma árvore só: são muitas, em sequência.', 'Overfitting não é boa generalização: é o oposto.'],
    cartoes: [
      ['KNN faz o quê?', 'Classifica pelo voto (ou regride pela média) dos K vizinhos mais próximos.'],
      ['Bagging x boosting?', 'Bagging treina em paralelo com reamostras; boosting treina em sequência corrigindo erros.'],
      ['Por que o Naive Bayes é "naive"?', 'Supõe que os atributos são independentes entre si, dada a classe.'],
      ['SVM busca o quê?', 'O hiperplano de maior margem entre as classes.'],
      ['Regressão logística serve para?', 'Classificação (sobretudo binária), com sigmoide e limiar.'],
      ['O que é overfitting?', 'Vai bem no treino e mal em dados novos.'],
    ],
  },
  {
    id: 'metricas', num: 16, area: 'ia', icone: '🎯', minutos: 10, destaque: 'Está no edital',
    titulo: 'Como medir um modelo: matriz de confusão e erros', curto: 'Métricas',
    em30s: 'VP, FP, FN, VN: a segunda palavra é o que o modelo disse; a primeira, se acertou. Regressão se mede por R², MSE, RMSE e MAE.',
    passos: [
      {
        tipo: 'texto', titulo: 'A matriz de confusão',
        html: `<p>Num classificador que diz se alguém está doente:</p>
<div class="rola"><table>
<tr><th></th><th>Está doente</th><th>Não está</th></tr>
<tr><th>Modelo disse DOENTE</th><td><b>VP</b> verdadeiro positivo</td><td><b>FP</b> falso positivo</td></tr>
<tr><th>Modelo disse SAUDÁVEL</th><td><b>FN</b> falso negativo</td><td><b>VN</b> verdadeiro negativo</td></tr>
</table></div>
<div class="caixa analogia"><b>Nunca mais confunda</b><p>A <b>segunda</b> palavra (positivo/negativo) é o que o <b>modelo disse</b>. A <b>primeira</b> (verdadeiro/falso) diz se ele <b>acertou</b>.</p></div>`,
      },
      {
        tipo: 'texto', titulo: 'As métricas que saem da matriz',
        html: `<div class="rola"><table>
<tr><th>Métrica</th><th>Pergunta que responde</th><th>Conta</th></tr>
<tr><td><b>Acurácia</b></td><td>No geral, quanto acertou?</td><td>(VP + VN) / total</td></tr>
<tr><td><b>Precisão</b></td><td>Dos que ele apontou, quantos eram?</td><td>VP / (VP + FP)</td></tr>
<tr><td><b>Revocação</b> (sensibilidade)</td><td>Dos que eram, quantos ele achou?</td><td>VP / (VP + FN)</td></tr>
<tr><td><b>F1</b></td><td>Equilíbrio entre as duas</td><td>2·P·R / (P + R)</td></tr>
</table></div>
<p class="mini suave">A matriz também funciona com várias classes.</p>`,
      },
      { tipo: 'lab', lab: 'confusao' },
      {
        tipo: 'texto', titulo: 'Erros de regressão',
        html: `<p>Em regressão, errar é prever o <b>número</b> errado. Previu 3 e era 5: erro de −2. No gráfico, é a distância do ponto à reta.</p>
<div class="grade">
<div><b>MAE</b>Média dos erros <b>absolutos</b>.</div>
<div><b>MSE</b>Média dos erros <b>ao quadrado</b>: pune mais os erros grandes.</div>
<div><b>RMSE</b>Raiz do MSE: volta à unidade original.</div>
<div><b>R²</b>Quanto da variação o modelo explica (quanto mais perto de 1, melhor).</div>
</div>`,
      },
      { tipo: 'lab', lab: 'regressao' },
      {
        tipo: 'teste', itens: [
          { texto: 'Falso positivo: o modelo previu positivo, mas o caso era negativo.', certo: true, porque: 'Disse positivo e errou.' },
          { texto: 'Falso negativo: o modelo previu negativo e o caso era negativo.', certo: false, porque: 'Isso é verdadeiro negativo.' },
          { texto: 'Precisão é a proporção de positivos reais que o modelo encontrou.', certo: false, porque: 'Isso é revocação. Precisão: dos previstos positivos, quantos eram.' },
        ],
      },
      { tipo: 'resumo', itens: ['2ª palavra = o que o modelo disse; 1ª = acertou?', 'Precisão: dos apontados. Revocação: dos reais.', 'Regressão: MAE, MSE, RMSE, R².'] },
    ],
    pegadinhas: ['Não troque precisão com revocação.', 'Falso negativo = disse "não" e era "sim".', 'Acurácia engana quando uma classe é muito rara.'],
    cartoes: [
      ['O que é falso positivo?', 'Modelo disse positivo e errou.'],
      ['O que é falso negativo?', 'Modelo disse negativo e errou.'],
      ['Precisão?', 'VP / (VP + FP).'],
      ['Revocação?', 'VP / (VP + FN).'],
      ['Métricas de regressão?', 'R², MAE, MSE e RMSE.'],
    ],
  },
  {
    id: 'redes', num: 17, area: 'ia', icone: '🕸️', minutos: 13,
    titulo: 'Redes neurais: neurônio, camadas e ativação', curto: 'Redes neurais',
    em30s: 'Neurônio: soma entradas × pesos + viés e aplica uma função de ativação. Camadas: entrada, ocultas, saída. Treinar é ajustar os pesos.',
    passos: [
      {
        tipo: 'texto', titulo: 'A ideia',
        html: `<p>Redes neurais artificiais se inspiram no cérebro: <b>neurônios</b> interligados. Por dentro, é matemática com <b>tensores</b>: um número é um escalar, uma tabela de números é uma matriz, e com mais dimensões é um tensor. Daí a <b>TPU</b> (<i>Tensor Processing Unit</i>), um processador feito para isso, como a GPU é para gráficos.</p>
<ul class="fluxo"><li><b>Entrada</b><br>recebe os dados (ex.: área e quartos de um imóvel)</li><li><b>Ocultas</b><br>extraem padrões cada vez mais abstratos</li><li><b>Saída</b><br>entrega a previsão</li></ul>`,
      },
      {
        tipo: 'texto', titulo: 'O que faz um neurônio',
        html: `<p>Ele é um consolidador matemático:</p>
<ol>
<li>multiplica cada entrada pelo seu <b>peso</b>;</li>
<li>soma tudo e acrescenta o <b>viés</b> (<i>bias</i>);</li>
<li>passa o resultado por uma <b>função de ativação</b>.</li>
</ol>
<p><b>Treinar é ajustar os pesos</b> (e vieses) até o desempenho ficar bom. É por isso que publicar os pesos ("open weight") é tão relevante.</p>`,
      },
      { tipo: 'lab', lab: 'neuronio' },
      {
        tipo: 'texto', titulo: 'Funções de ativação',
        html: `<p>São o componente <b>não linear</b> da rede: ligam, desligam ou ativam parcialmente cada neurônio. Sem elas, a rede só faria contas de linha reta.</p>
<div class="grade">
<div><b>Degrau</b>Abaixo do limiar, 0 (desligado). A partir dele, 1. Ex.: limiar 0,6.</div>
<div><b>ReLU</b>Negativo vira 0; positivo passa igual: <code>máx(0, x)</code>. É a mais usada.</div>
<div><b>Sigmoide</b>Espreme qualquer valor para entre 0 e 1.</div>
</div>`,
      },
      { tipo: 'lab', lab: 'ativacao' },
      {
        tipo: 'texto', titulo: 'A camada de saída',
        html: `<div class="rola"><table>
<tr><th>Função</th><th>Entrega</th><th>Tarefa</th></tr>
<tr><td><b>Sigmoide</b></td><td>Um valor de 0 a 1</td><td>Classificação <b>binária</b></td></tr>
<tr><td><b>Softmax</b></td><td>Uma probabilidade por classe, somando 100%</td><td>Classificação <b>multiclasse</b></td></tr>
<tr><td><b>Linear</b></td><td>O próprio número</td><td><b>Regressão</b></td></tr>
</table></div>`,
      },
      { tipo: 'lab', lab: 'saida' },
      { tipo: 'questao', id: 'q19', intro: 'Item longo e quase todo certo. Leia até a última palavra.' },
      {
        tipo: 'teste', itens: [
          { texto: 'A função softmax é típica da saída de problemas multiclasse.', certo: true, porque: 'Distribui probabilidades entre as classes.' },
          { texto: 'A ReLU transforma valores positivos em 1.', certo: false, porque: 'Positivos passam como são. Quem devolve 1 é o degrau.' },
          { texto: 'O treinamento de uma rede neural consiste em ajustar seus pesos.', certo: true, porque: 'Pesos e vieses.' },
        ],
      },
      { tipo: 'resumo', itens: ['Soma ponderada + viés → ativação.', 'Degrau, ReLU, sigmoide.', 'Saída: sigmoide (2 classes), softmax (várias), linear (número).', 'Mais camadas nem sempre é melhor.'] },
    ],
    pegadinhas: ['Mais camadas NÃO garantem melhor desempenho.', 'ReLU = máximo entre zero e a entrada.', 'Softmax para várias classes; sigmoide para duas.'],
    cartoes: [
      ['O que o neurônio calcula?', 'Soma das entradas × pesos + viés, passada pela função de ativação.'],
      ['O que é treinar uma rede?', 'Ajustar pesos e vieses.'],
      ['ReLU?', 'máx(0, x).'],
      ['Para que servem as funções de ativação?', 'Introduzem não linearidade.'],
      ['Sigmoide, softmax e linear na saída?', 'Binária, multiclasse e regressão.'],
      ['O que é TPU?', 'Processador especializado em operações com tensores.'],
    ],
  },
  {
    id: 'tiposredes', num: 18, area: 'ia', icone: '🧠', minutos: 14, destaque: 'Transformer é aposta',
    titulo: 'Tipos de rede, Transformer e deep learning', curto: 'Tipos de rede',
    em30s: 'Feedforward, RNN, LSTM, CNN, GAN, difusão e Transformer (atenção). Cebola: IA contém ML, que contém redes neurais, que contêm deep learning.',
    passos: [
      {
        tipo: 'texto', titulo: 'Feedforward e recorrentes',
        html: `<p><b>Feedforward</b>: a informação vai <b>só para a frente</b>, da entrada à saída. Classificação e regressão, principalmente com dados tabulares. É a rede da aula anterior.</p>
<p><b>RNN</b> (recorrente): processa uma <b>sequência passo a passo</b>, e o estado anterior influencia o próximo. Ela tem <b>memória</b>.</p>
<p><b>LSTM</b>: uma RNN com <b>células de memória</b> e um mecanismo de <b>esquecimento</b>, que descarta o irrelevante. Ótima em textos e <b>dependências de longo prazo</b>, e ameniza o problema do gradiente que "desaparece" em sequências longas.</p>`,
      },
      {
        tipo: 'texto', titulo: 'CNN, GAN e difusão',
        html: `<div class="grade">
<div><b>CNN</b> (convolucional)Especialista em <b>imagens</b>: aplica <b>filtros</b> (camadas de convolução) e reduz o tamanho (camadas de <b>pooling</b>). Classifica, detecta, segmenta.</div>
<div><b>GAN</b>Duas redes competindo: o <b>gerador</b> cria amostras falsas; o <b>discriminador</b> tenta distinguir da real.</div>
<div><b>Difusão</b>No treino, adiciona ruído à imagem e aprende a <b>removê-lo</b>. Para gerar, parte de ruído e vai limpando.</div>
</div>`,
      },
      { tipo: 'lab', lab: 'difusao' },
      {
        tipo: 'texto', titulo: 'Transformer: a base dos LLMs',
        html: `<p>Usa <b>mecanismos de atenção</b>, com <b>múltiplas cabeças</b> (<i>multi-head attention</i>), para pesar a relação entre os tokens e montar o contexto. Por isso lida com quantidades massivas de dados.</p>
<p>Cada cabeça aprende a prestar atenção em um tipo de relação. Para explicar, costuma-se imaginar "uma cabeça para tributário, outra para português", mas é só ilustração: o que cada uma aprende não é um assunto nomeável.</p>
<div class="caixa analogia"><b>Sinal de prova</b><p>Falou em <b>atenção</b>, <b>multi-head</b> ou <b>dados massivos para LLM</b>: é <b>Transformer</b>.</p></div>
<div class="caixa cuidado"><b>⚠ Imagens</b><p>Para <b>geração de imagens</b>, a resposta clássica é <b>difusão</b> (e GAN). Transformers também vêm sendo usados, inclusive dentro de geradores por difusão.</p></div>`,
      },
      { tipo: 'lab', lab: 'atencao' },
      {
        tipo: 'texto', titulo: 'A cebola: IA ⊃ ML ⊃ redes ⊃ deep learning',
        html: `<p>Todo algoritmo de <b>deep learning</b> é uma <b>rede neural</b>, que é <b>machine learning</b>, que é <b>IA</b>. O contrário não vale.</p>
<p>O que separa a rede profunda da "rasa" são as <b>múltiplas camadas ocultas</b>. Não há consenso sobre o número: costuma-se dizer mais de duas. Na prática, mais camadas dão ao modelo a capacidade de <b>extrair sozinho as características</b> dos dados.</p>`,
      },
      { tipo: 'lab', lab: 'cebola' },
      { tipo: 'questao', id: 'q20', intro: 'Último item. Pense no critério objetivo que separa deep learning.' },
      {
        tipo: 'teste', itens: [
          { texto: 'A LSTM possui mecanismos para esquecer informações irrelevantes.', certo: true, porque: 'É o portão de esquecimento.' },
          { texto: 'Em uma GAN, gerador e discriminador cooperam para o mesmo objetivo.', certo: false, porque: 'Competem: por isso "adversárias".' },
          { texto: 'Todo modelo de machine learning é um modelo de deep learning.', certo: false, porque: 'É o inverso: todo deep learning é machine learning.' },
        ],
      },
      { tipo: 'resumo', itens: ['RNN tem memória; LSTM memória longa.', 'CNN: convolução e pooling. GAN: adversárias. Difusão: tira ruído.', 'Transformer: atenção multi-head, base dos LLMs.', 'IA ⊃ ML ⊃ RNA ⊃ deep learning.'] },
    ],
    pegadinhas: ['CNN é imagem; RNN/LSTM é sequência.', 'GAN: redes competem.', 'Atenção/multi-head = Transformer.', 'Deep learning está DENTRO das redes neurais, não o contrário.'],
    cartoes: [
      ['Qual rede para sequências com dependências longas?', 'LSTM.'],
      ['Quais as camadas típicas de uma CNN?', 'Convolução e pooling.'],
      ['Como funciona uma GAN?', 'Gerador e discriminador competem.'],
      ['Como funciona um modelo de difusão?', 'Aprende a remover ruído; gera partindo de ruído.'],
      ['Marca do Transformer?', 'Mecanismo de atenção (multi-head attention).'],
      ['Ordem da cebola?', 'IA ⊃ machine learning ⊃ redes neurais ⊃ deep learning.'],
    ],
  },
];
