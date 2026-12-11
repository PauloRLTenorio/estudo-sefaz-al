import { Aula } from './types';

export const AULAS_ANALISE: Aula[] = [
  {
    id: 'bi', num: 4, area: 'analise', icone: '📊', minutos: 8,
    titulo: 'Business Intelligence: ETL, ELT e gerações de BI', curto: 'BI, ETL, ELT',
    em30s: 'BI junta dados de várias fontes para apoiar decisões. ETL transforma antes de carregar; ELT carrega e transforma no destino. BI 3.0 é o da inteligência artificial.',
    passos: [
      {
        tipo: 'texto', titulo: 'Do transacional para o analítico',
        html: `<p>Até aqui vimos o banco que <b>registra</b> o dia a dia. Agora vamos ao lado que <b>analisa</b>.</p>
<p><b>Business Intelligence (BI)</b> é um ecossistema que coleta dados de várias fontes, integra tudo por <b>esteiras (pipelines)</b> e entrega informação para decidir. O nome que a banca usa para o fim desse caminho é <b>sistema de apoio à decisão</b> (<b>DSS</b>, Decision Support System).</p>
<ul class="fluxo"><li><b>1. Fontes</b><br>sistemas e arquivos</li><li><b>2. Esteiras</b><br>ETL ou ELT</li><li><b>3. Repositório</b><br>warehouse, lake, lakehouse</li><li><b>4. Uso</b><br>painéis, análises, IA</li></ul>`,
      },
      {
        tipo: 'texto', titulo: 'ETL x ELT',
        html: `<p>E = extrair, T = transformar, L = carregar. Muda a <b>ordem</b>.</p>
<div class="rola"><table>
<tr><th></th><th>ETL</th><th>ELT</th></tr>
<tr><td><b>Onde transforma</b></td><td>Antes de carregar, numa área intermediária (staging)</td><td>No próprio repositório de destino</td></tr>
<tr><td><b>Custo</b></td><td>Maior: exige a estrutura intermediária</td><td>Dispensa essa estrutura</td></tr>
<tr><td><b>Carga típica</b></td><td>Em <b>lote</b> e mini-lote</td><td>Facilita <b>fluxo contínuo</b> / tempo real</td></tr>
<tr><td><b>Destino típico</b></td><td>Data warehouse (exige dado estruturado)</td><td>Data lake</td></tr>
<tr><td><b>Ponto forte</b></td><td><i>Compliance</i>: tratar (mascarar um CPF) antes que alguém leia</td><td>Escalabilidade e menor latência</td></tr>
</table></div>
<div class="caixa analogia"><b>Lote x fluxo</b><p>Lote é a loja que enche o caminhão e depois entrega. Fluxo é a água encanada: chega o tempo todo.</p></div>`,
      },
      { tipo: 'lab', lab: 'pipeline' },
      {
        tipo: 'texto', titulo: 'BI 1.0, 2.0 e 3.0 (já cobrado)',
        html: `<div class="grade">
<div><b>BI 1.0</b>Dados estruturados, painéis <b>estáticos</b>, foco em data warehouse e data marts.</div>
<div><b>BI 2.0</b><b>Self-service BI</b>: a própria área monta o painel (Power BI, QlikView, Qlik Sense). Entram dados semi e não estruturados e o data lake.</div>
<div><b>BI 3.0</b>O BI moderno: grande escala, tempo real quando preciso e, principalmente, <b>inteligência artificial</b>.</div>
</div>
<div class="caixa cuidado"><b>⚠ Atalho de prova</b><p>Falou em <b>inteligência artificial</b> dentro do BI: é <b>BI 3.0</b>. (Tempo real é desejável, não obrigatório.)</p></div>`,
      },
      {
        tipo: 'teste', itens: [
          { texto: 'No ELT, a transformação acontece em uma área intermediária, antes da carga.', certo: false, porque: 'Isso é ETL. No ELT a transformação é no destino.' },
          { texto: 'O ETL pode ser preferido quando dados sensíveis precisam ser tratados antes de ficarem disponíveis.', certo: true, porque: 'É o caso de compliance: trata na área de preparação, que ninguém consulta.' },
          { texto: 'O self-service BI é marca da geração 2.0.', certo: true, porque: 'O usuário de negócio passa a montar os próprios painéis.' },
        ],
      },
      { tipo: 'resumo', itens: ['BI → apoio à decisão (DSS).', 'ETL: transforma antes (lote, warehouse, compliance).', 'ELT: transforma no destino (escala, baixa latência, fluxo).', '1.0 estático · 2.0 self-service · 3.0 IA.'] },
    ],
    pegadinhas: ['IA no BI = 3.0.', 'ETL exige área intermediária; ELT não.', 'ELT não elimina a transformação: ela só muda de lugar.'],
    cartoes: [
      ['O que significa DSS?', 'Decision Support System: sistema de apoio à decisão.'],
      ['ETL x ELT: qual a diferença?', 'ETL transforma antes de carregar; ELT carrega e transforma no destino.'],
      ['Qual geração de BI trouxe o self-service?', 'BI 2.0.'],
      ['Qual geração de BI se marca pela IA?', 'BI 3.0.'],
    ],
  },
  {
    id: 'repositorios', num: 5, area: 'analise', icone: '🏛️', minutos: 11,
    titulo: 'Data warehouse, data lake e lakehouse', curto: 'Repositórios',
    em30s: 'Warehouse: só estruturado, esquema na escrita. Lake: tudo, esquema na leitura. Lakehouse: o lake com uma camada que permite SQL e governança.',
    passos: [
      {
        tipo: 'texto', titulo: 'Data warehouse',
        html: `<p>O armazém organizado. Guarda <b>só dados estruturados</b>, com <b>modelagem dimensional</b>: esquema <b>estrela</b> ou <b>floco de neve</b>, tabela <b>fato</b> e tabelas <b>dimensão</b>. Dividido por área, vira <b>data mart</b>.</p>
<p>Usa <b>schema-on-write</b> (esquema na escrita): para gravar, o dado tem de obedecer ao esquema já definido. Dá trabalho na entrada e facilita muito a consulta depois.</p>
<div class="caixa cuidado"><b>⚠ Não volátil</b><p>Depois de carregado, o dado não é alterado nem removido (como conceito), para preservar o histórico. Por isso o tratamento é feito <b>antes</b> da carga.</p></div>`,
      },
      {
        tipo: 'texto', titulo: 'Data lake',
        html: `<p>O lago: aceita <b>tudo</b>, estruturado, semiestruturado e não estruturado, do jeito que chega.</p>
<p>Trabalha com <b>schema-on-read</b> (o esquema é aplicado só na leitura) ou <i>schemaless</i> (sem esquema). Ganha muita escalabilidade.</p>
<div class="caixa"><b>O lado ruim</b><p>Sem padrão, não dá para consultar tudo com SQL de forma direta. Muitas vezes o lake só servia de depósito para alimentar um ETL, e daí o warehouse.</p></div>`,
      },
      {
        tipo: 'texto', titulo: 'Data lakehouse',
        html: `<p>O melhor dos dois mundos: mantém o armazenamento barato e escalável do lake e acrescenta uma <b>camada</b> de metadados e governança que permite consultar os arquivos com <b>SQL</b>, como se fossem tabelas.</p>
<p>Os três nomes para reconhecer: <b>Apache Hudi</b>, <b>Apache Iceberg</b> e <b>Delta Lake</b> (formatos de tabela). Uma "tabela Iceberg" se comporta como relacional, mesmo sem um SGBD relacional por trás.</p>
<div class="caixa reforco"><b>A pilha que os Fiscos usam</b><p><b>Apache Parquet</b>: formato de arquivo <b>colunar</b>, otimizado para leitura. <b>Arquitetura medalhão</b>: camadas <b>bronze</b> (bruto), <b>prata</b> (tratado) e <b>ouro</b> (pronto para uso). Com Parquet dá para consultar milhões de linhas em segundos; o <b>DuckDB</b>, por exemplo, lê Parquet direto com SQL.</p></div>
<p class="mini suave">Você também pode ver o termo <b>Data Mesh</b>: não é um formato, é uma forma de organizar os dados por domínios de negócio, cada área cuidando dos seus.</p>`,
      },
      { tipo: 'lab', lab: 'repositorios' },
      {
        tipo: 'texto', titulo: 'Tratar e transformar',
        html: `<p>Um jeito didático de dividir o "T" (não é doutrina, é só para organizar a cabeça):</p>
<div class="grade">
<div><b>Pré-processamento</b>Conserta o dado: erros, lacunas, complementos.</div>
<div><b>Transformação</b>Cria uma base nova a partir da existente: muda formato, deriva atributos.</div>
</div>`,
      },
      { tipo: 'questao', id: 'q06', intro: 'Ligue "não volátil" com o momento em que o dado pode ser corrigido.' },
      { tipo: 'questao', id: 'q07', intro: 'Pense no que o lake aceita na entrada.' },
      {
        tipo: 'teste', itens: [
          { texto: 'O data warehouse adota schema-on-read.', certo: false, porque: 'É schema-on-write. Schema-on-read é do data lake.' },
          { texto: 'O Parquet é um formato colunar voltado à leitura analítica.', certo: true, porque: 'Guarda por coluna, o que acelera consultas que leem poucas colunas de muitas linhas.' },
          { texto: 'Iceberg, Hudi e Delta Lake são tecnologias associadas ao lakehouse.', certo: true, porque: 'São os formatos de tabela que dão estrutura aos arquivos do lake.' },
        ],
      },
      {
        tipo: 'texto', titulo: 'Formatos de dados: JSON e UTF-8',
        html: `<div class="grade">
<div><b>Estruturado</b>Linhas e colunas com esquema fixo: tabelas.</div>
<div><b>Semiestruturado</b>Tem marcações que organizam, sem esquema rígido: <b>JSON</b>, XML.</div>
<div><b>Não estruturado</b>Texto livre, imagem, áudio, vídeo.</div>
</div>
<p><b>JSON</b> organiza dados em <b>objetos</b> (<code>{ }</code>) e <b>arranjos</b> (<code>[ ]</code>), com textos, números, booleanos e nulo.</p>
<p><b>UTF-8</b> é a codificação de caracteres Unicode de <b>tamanho variável</b>: de <b>1 a 4 bytes</b> por caractere.</p>`,
      },
      { tipo: 'questao', id: 'p109', intro: 'Duas coisas na frase: o que o JSON aceita e como ele é chamado.' },
      { tipo: 'questao', id: 'p110', intro: 'Atenção à palavra "fixo".' },
      { tipo: 'resumo', itens: ['Warehouse: estruturado, schema-on-write, não volátil.', 'Lake: tudo, schema-on-read.', 'Lakehouse: lake + camada que permite SQL (Hudi, Iceberg, Delta).', 'Parquet (colunar) e medalhão: bronze, prata, ouro.'] },
    ],
    pegadinhas: ['schema-on-WRITE = warehouse; schema-on-READ = lake.', 'Lakehouse não acaba com lake nem warehouse: unifica.', 'JSON e XML são semiestruturados.', 'UTF-8 tem tamanho variável (1 a 4 bytes).'],
    cartoes: [
      ['Schema-on-write é de quem?', 'Do data warehouse: o esquema é validado na gravação.'],
      ['Schema-on-read é de quem?', 'Do data lake: o esquema é aplicado na leitura.'],
      ['Cite três tecnologias de lakehouse.', 'Apache Hudi, Apache Iceberg e Delta Lake.'],
      ['O que é o Parquet?', 'Formato de arquivo colunar, otimizado para leitura.'],
      ['Camadas da arquitetura medalhão?', 'Bronze (bruto), prata (tratado) e ouro (pronto para uso).'],
      ['O que é um data mart?', 'Um recorte do data warehouse para uma área específica.'],
    ],
  },
  {
    id: 'bigdata', num: 6, area: 'analise', icone: '🌊', minutos: 6,
    titulo: 'Big Data e os Vs', curto: 'Big Data',
    em30s: 'Big Data não é só muito dado. Os Vs: volume, velocidade, variedade (os três iniciais), veracidade, valor e viscosidade.',
    passos: [
      {
        tipo: 'texto', titulo: 'Não basta ser grande',
        html: `<p><b>Big Data</b> são grandes bases com organização e propósito. O que o diferencia de um simples monte de dados são os <b>Vs</b>. Começaram três, viraram cinco, seis, e hoje há listas com muito mais.</p>
<div class="grade">
<div><b>Volume</b>Quantidade enorme de dados.</div>
<div><b>Velocidade</b>Gerados, recebidos e processados muito depressa.</div>
<div><b>Variedade</b>Muitas fontes e muitos formatos.</div>
<div><b>Veracidade</b>Qualidade e confiabilidade: o que está registrado é verdade?</div>
<div><b>Valor</b>Utilidade para decidir.</div>
<div><b>Viscosidade</b>Dificuldade de o dado fluir e se integrar entre sistemas.</div>
</div>
<div class="caixa cuidado"><b>⚠ Duas confusões</b><p><b>Valor</b> não é o "valor" gravado no campo: é o benefício para a decisão. <b>Viscosidade</b> é como num líquido: quanto mais viscoso, mais difícil de trabalhar (conceito citado no DAMA-DMBOK, a referência de governança de dados).</p></div>`,
      },
      { tipo: 'lab', lab: 'vs' },
      { tipo: 'questao', id: 'q08', intro: 'A banca citou "5 Vs". Confira se a definição de variedade bate.' },
      { tipo: 'resumo', itens: ['3 iniciais: volume, velocidade, variedade.', '+ veracidade, valor, viscosidade.', 'Variedade pode ser descrita pelos formatos ou pelas fontes.'] },
    ],
    pegadinhas: ['Veracidade = confiabilidade; valor = utilidade.', 'Viscosidade: quanto MAIS viscoso, MAIS difícil.'],
    cartoes: [
      ['Quais os 3 Vs iniciais?', 'Volume, velocidade e variedade.'],
      ['O que é veracidade?', 'Qualidade e confiabilidade dos dados.'],
      ['O que é viscosidade?', 'A dificuldade de fazer os dados fluírem e se integrarem entre sistemas.'],
    ],
  },
  {
    id: 'mineracao', num: 7, area: 'analise', icone: '⛏️', minutos: 10,
    titulo: 'Mineração de dados: tarefas, suporte e confiança', curto: 'Mineração',
    em30s: 'Mineração descobre padrões em dados. Em regras de associação: suporte é a frequência no total; confiança é condicional (entre os que têm A, quantos têm B).',
    passos: [
      {
        tipo: 'texto', titulo: 'Minerar dados',
        html: `<p><b>Data mining</b> é descobrir <b>padrões, relações e desvios</b> a partir de dados. Como o garimpo tira minério da rocha bruta, aqui se tira informação valiosa de dados brutos.</p>
<div class="grade">
<div><b>Classificação</b>Atribuir classes.</div>
<div><b>Agrupamento</b>Juntar por semelhança.</div>
<div><b>Regras de associação</b>O que aparece junto.</div>
<div><b>Mineração de texto</b>Extrair informação de textos.</div>
<div><b>Detecção de anomalias</b>Achar o que foge do padrão.</div>
</div>
<div class="caixa cuidado"><b>⚠ Mistura de propósito</b><p>Mineração usa as técnicas de <b>machine learning</b>, por isso as questões muitas vezes confundem as duas.</p></div>`,
      },
      {
        tipo: 'texto', titulo: 'Suporte e confiança, com pão e manteiga',
        html: `<p>Imagine <b>10 compras</b> de supermercado.</p>
<p><b>Suporte</b> = frequência geral. Pão aparece em 7 das 10: suporte do pão = <b>7/10 = 70%</b>. Produto frequente: vale deixá-lo à mão na loja.</p>
<p><b>Confiança</b> = frequência <b>condicional</b>: dado que comprou pão, qual a chance de levar manteiga? Agora só olho as <b>7</b> compras com pão. Se 4 delas têm manteiga: confiança = <b>4/7</b> ≈ 57%.</p>
<div class="caixa"><b>Suporte da regra</b><p>O suporte da regra "pão → manteiga" olha o total: as duas juntas em 4 das 10 = 40%.</p></div>
<div class="caixa"><b>Lift (para ir além)</b><p>É a confiança dividida pelo suporte do segundo item. Acima de 1, comprar o primeiro <b>aumenta</b> a chance do segundo; perto de 1, não há relação.</p></div>
<div class="caixa reforco"><b>Algoritmos</b><p><b>Apriori</b>: bom para bases pequenas. <b>FP-Growth</b>: bom para bases grandes (usa outra estrutura e evita gerar tantos candidatos).</p></div>`,
      },
      { tipo: 'lab', lab: 'associacao' },
      { tipo: 'questao', id: 'q09', intro: 'Cuidado com o sentido comum da palavra "confiança".' },
      {
        tipo: 'texto', titulo: 'Texto: o problema do "não"',
        html: `<p>Na <b>análise de sentimentos</b> (um tipo de mineração de texto), classifica-se uma frase como positiva ou negativa.</p>
<p>Contar palavras soltas engana: "<b>não</b> gostei" contém "gostei", mas é negativo. A <b>negação</b> inverte a polaridade, e é preciso olhar o contexto.</p>`,
      },
      { tipo: 'questao', id: 'p107' },
      { tipo: 'resumo', itens: ['Suporte: sobre o total. Confiança: sobre quem tem o antecedente.', 'Apriori (bases pequenas) x FP-Growth (grandes).', 'Em texto, negação muda a polaridade.'] },
    ],
    pegadinhas: ['Confiança é condicional, não é "dado confiável".', 'Suporte e confiança têm denominadores diferentes.'],
    cartoes: [
      ['O que é suporte?', 'A frequência do item (ou da combinação) no total de transações.'],
      ['O que é confiança de A → B?', 'Entre as transações com A, a proporção que também tem B.'],
      ['10 compras, 7 com pão, 4 destas com manteiga. Confiança pão → manteiga?', '4/7 (≈ 57%). O suporte da regra é 4/10.'],
      ['Apriori x FP-Growth?', 'Apriori para bases pequenas; FP-Growth para grandes.'],
    ],
  },
  {
    id: 'crispdm', num: 8, area: 'analise', icone: '🔄', minutos: 6, destaque: 'Está no edital',
    titulo: 'CRISP-DM: as seis etapas', curto: 'CRISP-DM',
    em30s: 'Negócio → Dados → Preparação → Modelagem → Avaliação → Implantação. Cíclico e iterativo: pode voltar a qualquer etapa.',
    passos: [
      {
        tipo: 'texto', titulo: 'Um roteiro para projetos de mineração',
        html: `<p>O <b>CRISP-DM</b> é um padrão para desenvolver soluções de mineração de dados. É preciso <b>saber as etapas de cor</b>:</p>
<ol>
<li><b>Entendimento do negócio</b></li>
<li><b>Entendimento dos dados</b></li>
<li><b>Preparação dos dados</b> (onde entram as técnicas da próxima aula)</li>
<li><b>Modelagem</b> (e primeira análise das métricas)</li>
<li><b>Avaliação</b> (validação)</li>
<li><b>Implantação</b> (deploy)</li>
</ol>
<div class="caixa analogia"><b>Para decorar</b><p>Dois "entendimentos" (negócio, dados), depois <b>preparar, modelar, avaliar, implantar</b>.</p></div>`,
      },
      {
        tipo: 'texto', titulo: 'Cíclico e iterativo',
        html: `<p>Se a avaliação reprovar, o projeto <b>não vai</b> para a implantação: volta à etapa que causou o problema (entendimento, preparação ou modelagem) e segue de novo.</p>
<p>Pode repetir várias vezes e não precisa passar de novo por todas as etapas.</p>
<div class="caixa cuidado"><b>⚠ Iterativo, não "interativo"</b><p>Iterativo = repete em ciclos. E palavras como "estritamente" ou "rigidamente sequencial" denunciam item errado.</p></div>`,
      },
      { tipo: 'lab', lab: 'crispdm' },
      { tipo: 'questao', id: 'q10', intro: 'Procure duas coisas erradas na mesma frase.' },
      {
        tipo: 'teste', itens: [
          { texto: 'A primeira etapa do CRISP-DM é o entendimento dos dados.', certo: false, porque: 'Primeiro o entendimento do negócio.' },
          { texto: 'Reprovado o modelo na avaliação, é possível retornar à preparação dos dados.', certo: true, porque: 'O processo é iterativo.' },
        ],
      },
      { tipo: 'resumo', itens: ['6 etapas: negócio, dados, preparação, modelagem, avaliação, implantação.', 'Cíclico e iterativo.', 'Preparação vem antes da modelagem.'] },
    ],
    pegadinhas: ['"Estritamente sequencial" → errado.', 'Preparação ANTES da modelagem.', 'Negócio ANTES dos dados.'],
    cartoes: [
      ['As 6 etapas do CRISP-DM?', 'Entendimento do negócio, entendimento dos dados, preparação, modelagem, avaliação, implantação.'],
      ['O CRISP-DM é linear?', 'Não: é cíclico e iterativo.'],
    ],
  },
  {
    id: 'preprocessamento', num: 9, area: 'analise', icone: '🧹', minutos: 12, destaque: 'Aposta para a prova',
    titulo: 'Preparação e pré-processamento de dados', curto: 'Pré-processamento',
    em30s: 'Escalar (min-max, z-score, robusto), discretizar, codificar, tratar ausentes (MCAR, MAR, MNAR) e outliers, enriquecer. Min-max sofre muito com outliers.',
    passos: [
      {
        tipo: 'texto', titulo: 'Por que mudar a escala',
        html: `<p>Variar 30 kg no peso é relevante. Variar 0,4 m na altura também é. Mas o computador vê "30" e "0,4" e acha que o peso importa muito mais. <b>Escalar</b> põe os atributos numa faixa comparável.</p>
<p><b>Normalização min-max</b>: o menor valor vira 0, o maior vira 1 e o resto é uma regra de três. Se vai de 10 a 30, o 20 vira 0,5.</p>
<div class="caixa cuidado"><b>⚠ Cuidado com o nome</b><p>"Normalização" aqui é de <b>escala</b>. Não tem nada a ver com formas normais de banco de dados.</p></div>`,
      },
      {
        tipo: 'texto', titulo: 'Padronização e escala robusta',
        html: `<p><b>Padronização (z-score)</b>: leva os dados para média <b>0</b> e desvio padrão <b>1</b>, com a fórmula da estatística: <code>z = (x − média) / desvio</code>. Não depende de saber o mínimo e o máximo.</p>
<p>Com outliers:</p>
<ul>
<li><b>Min-max</b>: muito sensível, porque usa justamente os extremos.</li>
<li><b>Z-score</b>: menos sensível, mas ainda sofre, pois o outlier mexe na média e no desvio.</li>
<li><b>Percentis</b> e <b>robust scaling</b>: os mais adequados.</li>
</ul>
<div class="caixa cuidado"><b>⚠ Como a banca joga</b><p>"A padronização lida melhor com outliers que a min-max" → <b>certo</b>. "A padronização é o método <b>ideal</b> com outliers" → <b>errado</b>.</p></div>`,
      },
      { tipo: 'lab', lab: 'escala' },
      {
        tipo: 'texto', titulo: 'Discretização e codificação',
        html: `<p><b>Discretização</b>: transforma valores contínuos em <b>faixas</b>. Pode usar faixas de <b>largura</b> fixa ou de <b>frequência</b> fixa (mesma quantidade de dados em cada uma). Cada faixa vira uma categoria (A, B, C) ou um número, como o ponto médio do intervalo.</p>
<p><b>Codificação</b>: transforma descrições em números. Ex.: <i>one-hot</i>, em que cada categoria vira uma coluna de 0 ou 1.</p>`,
      },
      { tipo: 'lab', lab: 'discretizacao' },
      {
        tipo: 'texto', titulo: 'Valores ausentes',
        html: `<p>Pode-se <b>excluir</b> ou <b>imputar</b> (preencher), mas antes entenda <b>por que</b> o dado falta:</p>
<div class="rola"><table>
<tr><th>Tipo</th><th>Significa</th><th>Exemplo</th></tr>
<tr><td><b>MCAR</b></td><td>Falta completamente ao acaso</td><td>Um formulário se perdeu num erro aleatório.</td></tr>
<tr><td><b>MAR</b></td><td>A falta depende de <b>outra</b> informação conhecida</td><td>Empresas pequenas deixam mais o campo em branco, e o porte está registrado.</td></tr>
<tr><td><b>MNAR</b></td><td>A falta depende do <b>próprio valor</b> ausente</td><td>Quem fatura muito evita informar o faturamento.</td></tr>
</table></div>`,
      },
      {
        tipo: 'texto', titulo: 'Outliers e enriquecimento',
        html: `<p><b>Outlier</b> é um valor aberrante, e isso <b>depende do contexto</b>: um valor muito alto não é necessariamente erro.</p>
<p>Tratar outlier nem sempre é remover. Às vezes ele é justamente o que se quer estudar (numa fiscalização, por exemplo).</p>
<p><b>Enriquecimento</b>: completar os dados com outras fontes, aumentando a completude.</p>`,
      },
      { tipo: 'questao', id: 'q11', intro: 'Questão direta de definição.' },
      {
        tipo: 'teste', itens: [
          { texto: 'A normalização min-max é robusta a outliers.', certo: false, porque: 'É a mais sensível, pois usa o mínimo e o máximo.' },
          { texto: 'Em dados MNAR, a ausência está relacionada ao próprio valor que falta.', certo: true, porque: 'Missing not at random.' },
          { texto: 'Todo valor muito alto deve ser removido por ser outlier.', certo: false, porque: 'Depende do contexto, e às vezes o outlier é o alvo da análise.' },
        ],
      },
      { tipo: 'resumo', itens: ['Min-max: 0 a 1, sensível a outliers.', 'Z-score: média 0, desvio 1; não é o ideal com outliers.', 'Robust scaling e percentis: melhores com outliers.', 'MCAR, MAR, MNAR. Discretizar, codificar, enriquecer.'] },
    ],
    pegadinhas: ['"Ideal para outliers" e "padronização" na mesma frase → desconfie.', 'Tratar outlier não é obrigatoriamente remover.', 'Normalização de escala ≠ normalização de banco.'],
    cartoes: [
      ['Fórmula do min-max?', '(x − mínimo) / (máximo − mínimo). Resultado entre 0 e 1.'],
      ['O que o z-score produz?', 'Média 0 e desvio padrão 1.'],
      ['Qual escala é mais adequada com outliers?', 'Robust scaling (mediana e quartis) ou percentis.'],
      ['O que é discretização?', 'Converter valores contínuos em faixas ou categorias.'],
      ['MCAR, MAR, MNAR?', 'Ausência completamente ao acaso; ao acaso (depende de outro dado); não ao acaso (depende do próprio valor).'],
    ],
  },
];
