# Changelog

Mais recente primeiro. A seção do topo é a fonte do post de novidades no Discord
(`tools/post-novidades.mjs`), então escreva pensando em quem vai ler lá.

## Não lançado

- **O site foi descontinuado.** O site oficial pôs a proteção da Cloudflare na frente do
  mercado, e com ela não há como ler as páginas de preço — nem por um servidor, como era até
  15/09/2026, nem pelo seu próprio navegador, que foi o que restou depois daquela data. Sem
  preço para mostrar, o site não tem mais o que fazer. O endereço continua respondendo, agora
  com um aviso e um link para o
  [mercado oficial](https://ro.gnjoyamericas.com/pt/intro/shop-search/trading), que é onde
  dá para ver preços e ofertas. Obrigado a quem usou, reportou e sugeriu coisas aqui. As
  outras ferramentas da comunidade continuam no ar.
- **O alerta de alta também avisa quando ninguém está vendendo o item.** O aviso sai uma
  vez enquanto não houver ofertas e pode sair de novo depois que alguma loja voltar a vender.
  Sugestão de IvanAbreu.

## 0.14.1 — 2026-09-30

- **A busca agora conhece mais 124 itens da atualização do cliente.** Entraram, entre outros,
  as Asas de Borboleta coloridas e caixas de asas. O catálogo tem 14.232 itens, sem perder
  nenhum da versão anterior.
- **Nomes e descrições acompanharam as tabelas novas do jogo.** Foram atualizados 225 nomes
  e 1.123 descrições. Por exemplo, o antigo "Machado Celestial" agora aparece como "Machado
  dos Céus".

## 0.14.0 — 2026-09-15

- **O site oficial pôs a proteção da Cloudflare na frente do mercado, e a coleta acabou.**
  Todos os IPs que buscavam os preços foram bloqueados, e não há como um servidor continuar
  lendo o mercado. Sem dado novo entrando, o que dependia dele saiu: as abas **Pechinchas**,
  **Variações** e **Estado**, as colunas de preço da **Buscar** e do **Meu inventário**, e o
  **servidor MCP**. O histórico coletado até aqui não vai voltar à tela — congelado, ele
  mostraria preço velho com cara de atual.
- **Cada item tem um link de Histórico para o site oficial.** Ao lado de **DP** e **Lojas**,
  ele abre a consulta de preço do site: mínimo, máximo, média e volume registrados para aquele
  nome, no seu servidor. É o histórico que o **site oficial** mantém e continua publicando —
  o que não volta é o nosso, o da coleta.
- **Os alertas de preço continuam, agora consultando o site pelo seu próprio navegador.** Na
  aba **Favoritos** você abre uma aba auxiliar no site oficial e clica num favorito
  ("bookmarklet") que arrasta para a barra do navegador. É essa aba que busca os preços da
  sua lista — **do seu computador e com o seu IP**, sem passar por servidor nosso. As
  instruções de conexão explicam isso antes da primeira consulta, e a tela mostra quantas
  consultas foram feitas nos últimos 15 minutos e lista as últimas.
- **O ritmo é escolhido por você, com um limite de segurança.** Dá para checar a cada 5, 10,
  15, 30 ou 60 minutos, e a tela recomenda até quantos itens vigiar em cada intervalo. As
  consultas saem uma de cada vez, espaçadas de 5 segundos, com teto de 30 a cada 15 minutos —
  os números vêm do que foi medido quando o site bloqueava a coleta.
- **Se o site bloquear (HTTP 429), você vê na hora.** Uma faixa vermelha diz a que horas
  aconteceu e quanto falta para voltar, e as consultas param sozinhas: nada de insistir, que
  é justamente o que transforma um bloqueio de 15 minutos em um de horas. Quem usa o push do
  ntfy recebe um aviso de que a verificação foi pausada. Se o Cloudflare pedir a verificação
  do "não sou um robô", a tela explica o que fazer.
- **A aba Buscar continua, agora sem preço e com o catálogo inteiro.** Procure pelo nome ou
  pelo ID, filtre por tipo (katar, carta, visual de topo…) e favorite com a estrela — ou clique
  em **Favoritar todos** para levar a busca inteira. Ela roda no próprio navegador, então
  responde a cada tecla e não gasta consulta ao site do mercado.
- **Em Favoritos, "Atualizar todos os preços" consulta a lista inteira de uma vez.** Itens de
  nome parecido saem numa consulta só: favoritar as cartas de um monstro e atualizar custa uma
  requisição, e não uma por carta. E um botão **Limpar favoritos** esvazia a lista —
  perguntando antes se você quer manter os itens que têm alerta.
- **Meu inventário continua igual no que importa**: abre o replay e vê tudo o que o
  personagem carrega, com filtros, busca por nome e exportação em CSV. O que saiu foram as
  colunas de preço e o total em zeny. Cada linha ganhou uma estrela, para mandar o item
  direto para a lista de acompanhamento.
- **O replay não sai mais do seu computador.** Ele é lido ali mesmo, no navegador — antes
  o arquivo ia até o nosso servidor para ser lido.
- **O site agora é só a página, sem servidor por trás.** A API pública (`/api/v1/...`) foi
  desligada junto com o MCP: sem dado de mercado para servir, o que sobrava dela — buscar
  item e ler replay — passou a rodar no navegador de quem usa.

## 0.13.0 — 2026-09-13

- **O alerta dos Favoritos agora avisa quando o item aparece à venda, a qualquer preço.** É
  para aquele item raro que ninguém vende e que você compra pelo preço que vier: em vez de
  inventar um alvo, escolha "Quando aparecer à venda" no alerta e o campo de preço some. O
  aviso sai uma vez, assim que alguma loja anunciar o item, com o menor preço do momento.
  Se o item já estiver à venda quando você ligar o alerta, ele avisa na próxima checagem. E
  para não encher o celular, não reavisa enquanto houver loja vendendo, nem se o preço cair.
  Só volta a avisar depois que o item some de todas as lojas e aparece de novo. Para saber
  de queda de preço, os alertas de "cair" e "subir" continuam lá.
- **A coluna "Un. à venda" voltou a dizer quantas peças há de verdade.** Um equipamento, que
  não empilha, aparecia com 5 ou 6 unidades numa loja onde havia 1, e o total do item vinha
  inflado na mesma proporção. A coleta enxerga o mesmo anúncio mais de uma vez, e desde a
  correção anterior das "lojas repetidas" cada passagem somava a quantidade de novo. Agora
  cada anúncio conta uma vez. Vale a partir da próxima coleta.

## 0.12.1 — 2026-09-01

- **A busca já conhece os itens da atualização nova do cliente.** São 104 nomes que ela
  ainda não achava — se você procurou por algum deles e voltou vazio, era só isso. O que
  entrou, nos maiores blocos:
  - **Sombrios do Esconderijo e do Furto** — greva, escudo, brinco e colar de cada uma das
    duas linhas, mais a Caixa de Sombrios de Furto.
  - **Pedras de encantamento** — Guerreiro, Mágico, Precisão e Variação, da 1 à 5.
  - **Equipamentos -LT** — as Gáleas de Cinzas (Guerreira, Afiada, Mágica e Lutadora) e uma
    leva de chapéus e acessórios, de Orelhinhas da Wickebine e Chapéu de Eddga a Marionete
    de Thanatos, os Pingentes da Força Física e Mental e os Ventiladores.
  - **Cordões e Capas Desconhecidas** — os seis Cordões (Ninja, Guerrilheiro, Asceta,
    Mestre, Animista e Hiperaprendiz) e as seis Capas por atributo, com o Pacote, a Caixa e
    a Alfaiataria que as distribuem.
  - **Arcas e combos de refino** — Elunium e Oridecon Perfeito 2, Arca Enriquecida III,
    Arca Perfeita II, Fundição 2, Carnium e Bradium P. 2 e os Combos de Minério.
  - **Caixas de evento** — as três Caixas Abençoadas, o Artefato Oval do Passado, os pacotes
    de agosto e as caixas de setembro (Vida, Sinos e Consumíveis).
- **Trinta e dois itens mudaram de nome, e dois desses grupos você provavelmente já procurou
  sem achar.** As comidas de evento que se chamavam exatamente como as normais — Língua no
  Vapor, Sopa da Imortalidade, Tônico de Hwergelmir e as outras — agora vêm marcadas com
  `[Evento]` e `[Especial]`, então dá para saber qual linha da busca é qual. E as caixas de
  consumível passaram a dizer quanto vem dentro: "Caixa de Poção Branca [100]", "Caixa de
  Semente de Yggdrasil [30]", "Caixa de Fruto de Yggdrasil [15]". De quebra, o Cupom de
  Transferência agora se chama Transferidor de Encanto.

## 0.12.0 — 2026-08-31

- **O gráfico de preço do item agora responde ao mouse.** Passe por cima e ele mostra a data
  e quanto cada linha valia ali: menor oferta, mediana das ofertas e média vendida, com uma
  guia marcando o ponto. Antes as curvas diziam o formato da coisa — subiu, caiu, estabilizou
  — mas o número tinha que ser adivinhado pela escala do lado, e num gráfico de trinta dias
  espremido no painel isso é chute. Série que não tem medida naquele dia não aparece no
  cartão, em vez de mostrar um zero que ninguém mediu. No celular, funciona tocando o
  gráfico.
- **O item que você acabou de favoritar não aparece mais como "#25697".** Favoritar e ir
  direto para a aba Favoritos mostrava a linha só com o número do item e uma fileira de
  travessões; recarregar a página resolvia, o que não é o tipo de coisa que alguém deveria
  precisar descobrir. O motivo era que a aba só conhece os preços da última checagem, e a
  checagem seguinte pode estar a meia hora. Agora o favorito novo é buscado na hora — só ele,
  não a lista inteira — e a linha já nasce com nome, ícone e preço.

## 0.11.0 — 2026-08-18

- **Dá para copiar o nome do item com um clique, na busca e no painel de detalhe.** Passe o
  mouse numa linha da busca e aparece o ⧉ ao lado do nome; no painel que abre ao clicar no
  item, ele fica sempre à vista, do lado do título. O que vai para a área de transferência é
  o nome inteiro, com os slots — "Espada Larga [1]", e não "Espada Larga" — que é o que se
  cola na busca do jogo ou num anúncio sem errar o colchete. De quebra, o título do painel
  agora também mostra os slots, como as tabelas já mostravam.

## 0.10.1 — 2026-08-18

- **A busca já conhece os itens da atualização nova do cliente.** São 111 nomes que ontem
  ainda não existiam por aqui — se você procurou por algum deles e a busca voltou vazia, era
  só isso. O que entrou, em três blocos:
  - **Cubos Sombrios** — a linha inteira, dos genéricos (Onda de Choque, Fatal, Escarlate,
    Psíquico) aos de classe, de Cavaleiro Rúnico a Invocador, mais os Raciais DEF e DEFM.
  - **Primordiais-LT e o refino que vem junto** — Wakizashi, Faca, Bastão, Pêndulo, Cauda de
    Gato, Revólver, Rifle, Escopeta, Gatling e Lança-Granadas, com os Martelos de Refino, os
    Reformadores e os Cadernos (Automagia, Portador, Fugaz, Durável) no mesmo pacote.
  - **Caixas de evento** — as três Caixas Abençoadas, as caixas de ovos de agosto, as dez
    Roletas de Setembro, o Artefato Oval Noturno e os itens de Arena.
- **Em compensação, 833 itens sumiram do catálogo — e isso é do jogo, não daqui.** O cliente
  aposentou esses itens e tirou o nome deles das tabelas; sem nome não há como procurar,
  então eles saíram. É coisa que você provavelmente não ia procurar mesmo — equipamento de
  aluguel, visuais de temporadas antigas, Pantufas de Coelho, Anel da Água, Toalha de Praia.
  Fica o aviso porque a diferença é visível: se um item antigo parou de aparecer na busca de
  um dia para o outro, é por aqui que passou.
- Nada mudou de comportamento no site: mesma tela, mesmos filtros, mesmo cálculo de preço. O
  que mudou foi só a lista de nomes que ele reconhece.

## 0.10.0 — 2026-08-15

- **Agora dá para filtrar o inventário por valor, por concorrência e por liquidez.** Subir
  um replay respondia "quanto vale tudo isso", mas não a pergunta seguinte, que é a que
  interessa na hora de montar a loja: *o que eu ponho à venda hoje?* Entre trezentas linhas
  ordenadas por preço, a resposta estava lá — só não dava para chegar nela. São quatro
  campos novos na barra de filtros, todos começando desligados, então a tela abre igual à
  de antes.
  - **Já vendidos ≥** — quantas unidades daquele item o site já registrou vendidas. É o
    filtro de liquidez: separa o que de fato sai do que só tem preço bonito no anúncio.
  - **Total ≥** — piso de zeny por linha, para sumir com o rabo de itens de 200z que ocupa
    a tela inteira. Vale o total da pilha, que é o que compete por um espaço na sua loja.
  - **Lojas ≤** — teto de concorrência. Poucas lojas vendendo é onde você define o preço;
    muitas é onde você entra numa fila.
  - **Esconder sem preço** — tira da frente o que ninguém está vendendo agora, que é
    justamente sobre o que não dá para agir.
- **O que eles valem é a combinação.** `Total ≥ 10.000` com `Lojas ≤ 15` e
  `Já vendidos ≥ 100` é, numa frase: vale a pena, ninguém está disputando, e comprovadamente
  sai. Num inventário de teste isso vai de 93 itens para 9 — e os 9 são a lista do que
  colocar na loja.
- **Uma ressalva sobre o "Já vendidos", porque ela muda como ler o número:** é o acumulado
  histórico que o site publica, não a velocidade de venda de hoje. Ele premia item velho e
  comum tanto quanto item que gira rápido — uma Poção Vermelha vai ganhar de qualquer
  chapéu bom nessa coluna, sempre. Ainda é o melhor sinal de liquidez que existe no dado
  disponível, e a tela avisa isso ao lado do campo em vez de deixar você descobrir sozinho.
- Os filtros valem também para **o CSV e para os totais do topo**, não só para a tabela: o
  "Selecionado" acompanha o que sobrou, e o que você exporta é exatamente o que está vendo.
- **Achou um preço errado ou uma tela quebrada? Agora dá para avisar sem ser pelo Discord.**
  No rodapé há dois links novos: **Reportar**, que abre o formulário já marcado como sendo
  deste projeto, e **Acompanhar**, que mostra o quadro com o que já foi reportado e em que
  pé está. É o mesmo rastreador das outras ferramentas do LATAM Tools. O Discord continua
  onde sempre esteve — o que muda é que o relato deixa de se perder no meio da conversa.

## 0.9.1 — 2026-08-14

- Só arrumação interna: **nada muda no que a API ou o site respondem** — conferido
  comparando a resposta inteira do mesmo replay antes e depois, campo por campo.
  - A costura que juntava a listagem do armazém com os depósitos e retiradas subiu
    para o `rrfparser` 1.2.0, como `storageAt`. Ela morava aqui e não devia: o que
    ela sabe é protocolo do jogo, não mercado. A biblioteca mandava cada consumidor
    resolver isso por conta, o que ia render uma cópia no simulador e outra no
    RagnaRecap, cada uma com a sua resposta para os casos estranhos — exatamente a
    duplicação que motivou extrair a biblioteca na 0.8.0. Agora existe uma vez, e os
    três ganham a mesma correção quando ela vier.

## 0.9.0 — 2026-08-14

- **O armazém entrou na conta.** Até agora "quanto vale tudo que eu tenho?" respondia só
  pela mochila, pelo carrinho e pelo que estava vestido — e para muita gente é justamente
  no armazém do Kafra que mora a parte valiosa, guardada ali para vender depois. Agora o
  armazém do Kafra e o do clã aparecem item por item, com preço, e entram no total.
  - **Tem um jeito de gravar:** abra a janela do armazém durante a gravação do replay. O
    conteúdo do armazém não está dentro do arquivo `.rrf` — o servidor manda a lista no
    instante em que a janela abre, então um replay gravado sem passar no Kafra não tem como
    saber o que há lá. Quando isso acontece, a resposta diz que o armazém não foi aberto,
    em vez de mostrar um armazém vazio que não é verdade.
  - As sugestões de "o que vale a pena vender" agora incluem o que está guardado, e cada
    sugestão diz **de onde** o item é: mochila, carrinho, armazém ou armazém do clã. Sem
    isso a lista mandava vender um item sem dizer onde ele estava.
  - **Cuidado com o do clã:** ele é compartilhado. Os itens dele entram na conta e nas
    sugestões, e a resposta avisa que não são só seus.
  - Se a listagem do armazém chegar partida e faltar pedaço, a resposta avisa que o valor
    dele está por baixo, em vez de apresentar uma soma incompleta como se estivesse fechada
    — o servidor manda a própria contagem de pilhas, e ela é conferida contra o que chegou.
  - Como o armazém entra no total, **o total de dois replays só é comparável se os dois
    tiverem passado no Kafra** — o mesmo personagem gravando sem abrir o armazém aparece
    valendo menos sem ter perdido nada.
- **Itens com grau de encantamento agora avisam.** O aviso de "este preço é do item base"
  já saía para refino e cartas; o grau (`[D]`, `[C]`, `[B]`, `[A]`) faltava, e um item de
  grau A saía com o preço do item sem grau, calado.
- Por dentro: o `rrfparser` subiu para a 1.1.0, que é de onde vem a leitura dos armazéns.
  Ler os armazéns custa decodificar o fluxo de pacotes do replay, e não só os contêineres
  do arquivo — o servidor ficou 23 KB maior e cada replay leva 0,4 ms a mais para ser lido.
- Some daqui uma suspeita antiga: aqueles containers de item "não identificados" que o
  replay traz **não** são o armazém, como se achava. Uma gravação feita com as duas janelas
  abertas mostra que eles vêm vazios do mesmo jeito.

## 0.8.0 — 2026-08-12

- **O leitor de replay daqui virou um projeto à parte, e agora conserta os outros.** Ler um
  arquivo `.rrf` era código copiado em três lugares — aqui, no simulador de dano e no
  RagnaRecap — e cada cópia foi seguindo seu caminho. Agora é uma biblioteca só, o
  [rrfparser](https://github.com/adsonpleal/rrfparser), e a versão que virou padrão foi a
  daqui: era a única que separava direito mochila, carrinho e equipamento. As outras duas
  juntavam tudo numa lista só e, como a numeração de posições de cada container começa do
  zero, um item do carrinho podia tomar o lugar de um da mochila. A correção chega agora aos
  três de uma vez.
  - Para quem usa a valoração de inventário daqui, **nada muda**: a conta já estava certa e o
    resultado é o mesmo item por item. A troca foi conferida decodificando 566 gravações
    reais com o leitor antigo e o novo lado a lado, exigindo saída idêntica nos dois.

## 0.7.1 — 2026-08-11

- **O catálogo pegou a atualização de agosto: são 85 itens novos para consultar.** Entre
  eles os Elmos da Fé das classes mais recentes, as 15 cartas da Arena, os equipamentos das
  masmorras de Geffen e do Dirigível, os pacotes de agosto e o Artefato Oval das Flores. O
  catálogo estava parado em 23/07: quem procurasse por qualquer um desses não achava nada, e
  agora acha.
  - Outros 36 itens tiveram nome ou descrição corrigidos no jogo, e a correção veio junto. A
    **Lança Espectral**, cuja descrição ainda saía em espanhol, agora está em português; o
    **Esboço do Cetro** deixou de se chamar Esboço de Varinha; e quatro pergaminhos Adulter
    Fides que estavam com os nomes trocados entre si (Shuriken com Huuma, Cauda de Gato com
    Rabo-de-Gato) voltaram ao lugar.
- **E atualizar isso virou um comando só.** Os nomes dos itens agora vêm direto de uma
  extração do cliente do jogo, publicada num lugar só e sempre na versão que está no ar. Até
  aqui eram uma cópia trazida à mão de outro projeto, que só envelhecia quando ninguém
  lembrava de atualizar — foi por isso que o catálogo ficou três semanas para trás sem
  ninguém notar. Da próxima atualização do jogo em diante, item novo e nome corrigido chegam
  aqui no mesmo dia.

## 0.7.0 — 2026-08-10

- **Novidade: o simulador de visuais agora sabe o que dá para comprar.** O catálogo de lá
  ganhou os filtros "já visto no mercado" e "à venda agora", e cada visual leva direto
  para a página do item aqui. Quem monta um visual descobre na hora o que está numa loja
  neste momento e o que só existe no sonho.
  - Do lado daqui é uma rota nova, `GET /api/v1/ids`: dois vetores de ids — `inMarket` e
    `forSale` — sem preço e sem paginação, com o mesmo `nextTradingAt` do lote. Um
    catálogo de fora se filtra inteiro com uma requisição, em vez das dezenas de páginas
    de busca que isso custava.
  - `visuais.latam-tools.com.br` entrou na allowlist de origens; é o que permite o
    navegador chamar a API de lá.

- **O agente também pergunta o preço de vários itens de uma vez.** O lote existia só na
  API (`GET /api/v1/prices`); agora é a ferramenta `get_prices` do MCP, com o mesmo teto de
  100 itens e resposta idêntica, item por item, à do `get_price` sozinho. Perguntar "quanto
  vale essa lista aqui?" deixou de custar uma chamada por item.
  - Uma referência ruim no meio da lista não derruba o resto: id que o mercado não conhece
    sai em `missing`, nome ambíguo ou inexistente sai em `naoResolvidos` com o motivo.
  - A busca aceita lista de ids (`502,501`) desde a 0.5.0, mas o schema do MCP dizia "id
    exato", no singular — nenhum agente tinha por que tentar. Agora está escrito lá.

- **E pergunte ao agente quais são os mais baratos.** O `search_items` do MCP ganhou
  `ordenar` e `decrescente`, as mesmas ordens que a tabela do site usa (`price`, `median`,
  `stores`, `units`, `discount`, `sold`, `market_*`, `name`, `id`). A ordem sai do conjunto
  inteiro, como no site: "as dez poções mais baratas" são as mais baratas de todas, não as
  mais baratas das dez que couberam na página. A resposta do MCP continua sem as colunas de
  preço — os ids saem ordenados e o `get_prices` traz os números de quem você quiser.
- **`market_ids` fecha a última rota que só a API tinha.** Os dois vetores de ids do
  `GET /api/v1/ids` — o que já passou pelo mercado e o que está à venda agora — agora
  também pelo MCP, para cruzar com uma lista grande de itens de uma vez. São alguns
  milhares de números e a ferramenta avisa disso: para quase toda pergunta, `search_items`
  com `aVendaAgora` ou `get_prices` custam muito menos.
  - No mesmo pente-fino: o `data_status` agora aceita `coletas`, o `limit` que
    `GET /api/v1/snapshots` já tinha e ele não. Com isso o MCP não tem mais nenhuma rota
    nem parâmetro da API sem equivalente.

## 0.6.0 — 2026-08-10

- **Mudança: a consulta ao vivo saiu.** Era uma requisição ao site no meio do seu pedido —
  lenta, limitada a 5 por minuto, e recusada justamente quando o site estava sobrecarregado.
  As coletas costumam ter menos de uma hora, e para o mercado deste instante o link do site
  oficial já vem junto de cada item, ordenado do mais barato para o mais caro. Uma coisa a
  menos que pode falhar sem que ninguém ganhe nada com isso.
  - Saíram a ferramenta `refresh_live` do MCP, a rota `POST /api/v1/live/items/:item/refresh`
    e o campo `liveEnabled` de `GET /api/v1/status`. Quem chamava a rota recebe 404.
  - O histórico daquelas consultas continua no banco e continua fora das leituras, como
    sempre esteve: uma consulta ao vivo cobria um item só e nunca foi retrato de mercado.
- **Mudança: o código do serviço voltou a ser público.** Quem coleta os dados passou a ser
  um componente à parte, atrás de uma interface pequena, e o resto — banco, API, MCP,
  interface, leitura de replay — está aberto de novo em
  [github.com/adsonpleal/latam-market](https://github.com/adsonpleal/latam-market).

## 0.5.1 — 2026-07-31

- **Correção: a descrição do item mostrava a marcação crua dos destinos.** Onde devia
  estar escrito "Leve essa pedra para a [Loja Fashion]", aparecia
  `<NAVI>[Loja Fashion]<INFO>mal_in01,20,107,0,100,0,0</INFO></NAVI>` na tela. São 855
  itens do catálogo com pelo menos um destino desses.
- **Novidade: o nome do lugar virou link, e clicar copia o `/navi` pronto** para colar no
  chat do jogo — no exemplo acima, `/navi mal_in01 20/107`. O nome interno do mapa não
  aparece em canto nenhum da interface do Ragnarok, então é justamente o que ninguém
  consegue digitar de cabeça.
  - Vale no painel de detalhe do item. No cartão que aparece ao passar o mouse o nome sai
    limpo, mas sem link: o cartão fecha assim que o ponteiro sai da linha, e não daria
    tempo de clicar.

## 0.5.0 — 2026-07-30

- **Novidade: a aba Buscar virou tabela, com preço e colunas configuráveis.** Ideia do
  **Shummuy** — obrigado! Antes a busca só dizia o nome e o tipo, e para saber o preço
  era preciso abrir um item de cada vez.
  - Nasce enxuta: estrela, item, tipo e **mais barato**. Em "Colunas" você liga o que
    quiser — mediana, lojas, unidades à venda, vendedor, média vendida, **vs. média
    vendida**, já vendidos, mín./máx. vendido, id — e a escolha fica guardada no seu
    navegador, separada da de "Meu inventário" e da de Favoritos.
  - **Ordenar vale para a busca inteira, não só para o que está na tela.** Clicar em
    "Mais barato" com 300 resultados traz o mais barato dos 300, e não o mais barato dos
    50 carregados: quem ordena é o servidor. "Carregar mais" continua a ordem.
  - Item sem ninguém vendendo fica no fim da lista nos dois sentidos, em vez de ocupar o
    topo do decrescente com uma coluna de travessões.
- **Novidade: dá para buscar vários ids de uma vez** — `502,501` (ou separados por
  espaço) devolve os dois, na ordem em que você digitou. Serve para comparar um punhado
  de itens lado a lado sem buscar um por um. Vale também para o agente, pelo MCP.
- **Novidade:** `GET /api/v1/items` agora aceita `sort` (`price`, `median`, `stores`,
  `units`, `market_avg`, `discount`, `sold`, `market_min`, `market_max`, `name`, `id`) e
  `dir`, e devolve o preço de cada linha junto do resultado. A resposta do MCP continua
  enxuta, sem preço, para não gastar o contexto do agente com o que ele não pediu.

## 0.4.0 — 2026-07-30

- **Novidade: Favoritos, com alerta de preço no celular.** Marque a estrela nos itens que
  você acompanha, defina um alvo e receba um push quando o mercado bater o número.
  - Favorite de onde estiver: na **Buscar**, no painel de detalhe do item, ou colando um
    **ID** direto na aba.
  - O alerta avisa **quando cai** (para quem quer comprar) e **quando sobe** (para quem
    quer vender). Não repete no mesmo preço: só avisa de novo se andar mais na direção
    escolhida, e rearma sozinho quando o preço volta para o outro lado do alvo.
  - A notificação vai pelo **ntfy.sh**, um app gratuito de push. Sem cadastro, sem chave:
    você escolhe um nome de tópico (tem botão para gerar um difícil de adivinhar), assina
    no celular e clica em **Testar**.
  - O push sai **direto do seu navegador** para o ntfy. Nosso servidor nunca vê o seu
    tópico nem a sua lista de itens.
  - Colunas configuráveis como em "Meu inventário", juntando o que Pechinchas e Variações
    mostram — preço agora, usual, desconto, variação, lojas, vendedor — mais a coluna
    **Falta**, que diz o quanto ainda precisa andar até o alvo. Ordenar por ela põe no
    topo o que está quase disparando.
  - A lista de favoritos vale para os dois servidores; o **alvo** é por servidor, porque
    FREYA e NIDHOGG cobram preços bem diferentes pelo mesmo item.
  - Ressalva honesta: os alertas só rodam enquanto a aba estiver aberta.
- **Novidade: as lojas passam a ser coletadas a cada 30 minutos**, e não a cada hora.
  Todos os preços do site ficam na metade da idade.
- **Novidade: os links de "Lojas" abrem já ordenados do mais barato.** Você clica vindo de
  um preço — o menor da tabela, ou o alvo de um alerta que acabou de tocar — e o anúncio
  que você procura está na primeira linha, não perdido no meio da lista. Vale em todas as
  telas e também no link que a notificação do celular abre.
- **Novidade:** a API ganhou `GET /api/v1/prices?items=1,2,3`, que devolve o preço de até
  cem itens numa chamada só. É o que deixa a aba Favoritos acompanhar trinta itens
  gastando uma requisição por ciclo em vez de trinta.
  - A resposta também diz **quando sai a próxima coleta**, então a página dorme até o dado
    novo chegar em vez de perguntar de minuto em minuto. Por isso não existe (nem faz
    falta) um campo de "verificar a cada N segundos": checar mais que uma vez por coleta
    devolveria exatamente os mesmos números.

## 0.3.0 — 2026-07-29

- **Novidade: o mercado agora tem cara.** Em https://mercado.latam-tools.com.br dá para
  subir o seu `.rrf` e ver, numa tabela, quanto vale cada coisa que você tem — sem
  `curl`, sem agente, sem instalar nada.
  - Ícone de cada item e a descrição do jogo ao passar o mouse.
  - Filtro por mochila, carrinho e equipado, e um botão para esconder o que é
    intransferível (ligado por padrão).
  - Colunas separando o que está à venda **agora** do que o site já publicou como
    **vendido** — são medidas diferentes e não se somam.
  - Exportação em CSV que abre no Excel sem estropiar acento.
  - Painel por item com histórico, as lojas mais baratas com nome do vendedor e o
    avaliador ("por quanto devo vender?").
  - E também busca, pechinchas, maiores variações e o estado das coletas.
- **Novidade:** cada item de um replay agora vem com o agregado do site (média, faixa e
  quantas unidades já foram vendidas) e com quantas unidades estão à venda. Antes só
  saía o preço mais barato e a mediana.
- **Novidade:** dá para filtrar a busca por **tipo** (adaga, cajado, equipamento de
  cabeça, carta, visual… 39 categorias) e por **onde a peça é equipada** (topo, meio,
  baixo, armadura, capa, calçado, acessório, arma, escudo).
  - Os filtros funcionam sozinhos: "me mostra todas as katars" não precisa de texto
    nenhum. `q` deixou de ser obrigatório quando há `type` ou `slot`.
  - A classificação sai da descrição do cliente e cobre **98% do que já apareceu no
    mercado**. O `search_items` do MCP ganhou os mesmos filtros.
- **Correção:** buscar pelo id não achava nada — a busca só olhava o nome. Agora um id
  exato vem primeiro, e aparece mesmo que ninguém esteja vendendo o item.
- **Novidade: NIDHOGG entrou.** O seletor no topo troca o servidor e vale para tudo —
  preços, busca, pechinchas, variações e a avaliação do replay. A escolha fica salva
  entre sessões, e trocar reprecifica o replay que já estava na tela, sem pedir o
  arquivo de novo.
  - Na API é `?server=NIDHOGG`; no MCP, o argumento `servidor` em toda ferramenta.
  - Sem o parâmetro, tudo continua respondendo FREYA — nada do que já existia mudou de
    significado. Um servidor escrito errado é erro 400, e não o padrão em silêncio.
- **Mudança:** `GET /` passa a devolver a interface. Antes respondia um 404 em JSON.
- **Mudança:** schema do banco na versão 3. A v2 trouxe `item_type` e `equip_slots`; a
  v3 acrescentou o servidor à chave de `price_point`, `listing_stats` e `listing_daily`
  e moveu "visto no mercado" para `item_market`. Tudo que existia é carimbado como
  FREYA. A migração roda sozinha no boot.

## 0.2.1 — 2026-07-29

- **Novidade:** toda resposta que menciona um item agora traz links — a página do item
  no Divine Pride e a busca ao vivo no site oficial. Dá para conferir sem procurar o
  item na mão.
  - O site recusa caractere especial na busca, então o link usa o maior trecho seguro
    do nome: `Ovo de Abelha-Rainha` vira uma busca por `Ovo de Abelha`, que acha o
    item do mesmo jeito.
- **Correção:** a consulta ao vivo não tinha limite de uso pelo MCP — só pela API.
  Agora o teto vale para os dois.
- **Correção:** a coleta periódica abriria uma transação dentro de outra e morreria na
  primeira página.
- **Desempenho:** consulta MCP ~1,3 ms mais rápida, busca por nome exato 550× mais
  rápida, e a limpeza periódica saiu da thread principal (parava a API por ~1 s a cada
  hora).

## 0.2.0 — 2026-07-29

- **Novidade:** o projeto deixou de ser só um scraper e virou um serviço. Agora tem
  uma API REST e um servidor MCP servindo os mesmos dados, no mesmo processo, em
  `mercado.latam-tools.com.br`.
- **Novidade (MCP):** dez ferramentas para conversar com o mercado — consultar preço,
  listar ofertas, ver histórico, avaliar se um preço é bom, achar pechinchas e
  maiores variações, e conferir a idade dos dados.
- **Novidade (replay):** leitura de arquivos `.rrf` do Ragnarok para precificar
  inventário, carrinho e equipamento de uma vez.
  - O carrinho de mercador foi identificado no chunk 4516 do container de itens, que o
    parser do projeto irmão ignorava.
  - Inventário e carrinho passam a ser lidos separadamente: os dois numeram as
    posições a partir do zero, e o parser antigo fundia tudo num mapa só — item de
    carrinho podia sumir atrás de item da mochila, ou vazar para dentro dela.
- **Novidade (histórico):** os dados passam a ser guardados em SQLite com retenção em
  camadas, então dá para perguntar como o preço estava semana passada. Antes cada
  coleta sobrescrevia a anterior.
- **Novidade (ao vivo):** consulta em tempo real de um item, com limite por IP e cache
  curto. É explicitamente marcada como cara nas ferramentas do MCP, para o agente
  preferir os dados já coletados.
- **Novidade (coleta):** o servidor coleta sozinho — `trading` de hora em hora,
  `market-price` a cada seis, numa worker thread para não travar a API.
- **Mudança:** uma coleta bloqueada pelo site deixou de parar o processo inteiro. Um
  problema na coleta não atrapalha mais quem está consultando.
- **Infra:** licença MIT, repositório versionado, deploy por GitHub Actions para o EC2.
