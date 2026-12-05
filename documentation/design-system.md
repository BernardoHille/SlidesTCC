# Sistema visual — Defesa do TCC

Fonte única dos valores: `src/styles/tokens.css`. Este documento explica as regras de uso;
em caso de divergência, o arquivo de tokens prevalece.

## 1. Princípios

1. **A evidência é o protagonista.** Fotografias, renderizações e capturas da pesquisa aparecem
   sem filtros, sem recoloração, sem cortes que alterem a leitura e sempre com legenda e fonte.
2. **Editorial, não corporativo.** Serifa de display para títulos e frases-chave, sans-serif
   neutra para texto e dados, muito espaço em branco, uma ideia por slide.
3. **Alternância claro/escuro com função.** Claro para conteúdo analítico (tabelas, comparações,
   diagramas); escuro para abertura, transições de parte, impacto visual e demonstração.
4. **Amarelo é raro.** `#E4BF38` marca apenas o que exige atenção: a variante adotada, o controle
   ativo, o marcador de prévia. Nunca é cor de fundo de áreas grandes.
5. **Motivo gaussiano discreto.** Elipses translúcidas aparecem só na capa e em diagramas
   conceituais, sempre **fora** das imagens de evidência.

## 2. Palco e grade

- Palco fixo de **1920 × 1080 px**, escalado como um todo para caber na janela (16:9 preservado;
  sobras em `--c-forest-deep`). Todas as medidas abaixo são do palco.
- Margens: `--pad-x` 120 px (laterais), `--pad-top` 96 px, `--pad-bottom` 104 px.
- Calha `--gutter` 32 px; escala de espaçamento 8 · 16 · 24 · 32 · 48 · 64 · 96 px.
- Cromo do slide: rótulo da parte (canto superior esquerdo), número `NN / 24` e barra de progresso
  em "camadas de solo" (rodapé). O cromo é omitido apenas na capa (`chrome: false`); no
  apêndice mostra `A1…A11 · Apêndice` e no laboratório `Prévia A/B/C · não final`.
- Nenhum slide tem barra de rolagem interna; `scripts/test-deck.js` verifica os 38 slides.

## 3. Cor

### Paleta base (do briefing)

| Token | Hex | Uso |
|---|---|---|
| `--c-forest` | `#17241E` | fundo escuro principal, capa |
| `--c-green` | `#426B4F` | diagramas, numerais, informação secundária |
| `--c-earth` | `#B49A75` | elementos associados ao solo, filetes de aviso |
| `--c-sand` | `#E8E5DC` | superfícies neutras sobre claro |
| `--c-yellow` | `#E4BF38` | destaque e interação (parcimonioso) |
| `--c-paper` | `#F5F3ED` | fundo claro |
| `--c-graphite` | `#202720` | texto principal sobre claro |

Derivados (ajustes de contraste, não cores novas de identidade): `--c-forest-deep #0F1713`,
`--c-forest-raised #1F2F27`, `--c-green-soft #8AA592`, `--c-earth-deep #6F5A3F`,
`--c-yellow-deep #8A6D09` (amarelo legível como texto sobre claro).

### Temas por slide (`data-theme`)

| Papel | claro (padrão) | escuro | terra |
|---|---|---|---|
| `--bg` | `#F5F3ED` | `#17241E` | `#2A241F` |
| `--fg` | `#202720` | `#EEEBE2` | `#F1EBE0` |
| `--fg-muted` | `#586155` | `#B3BCB0` | `#C9BBA5` |
| `--fg-faint` | `#7D8579` | `#85907F` | `#9A8B74` |

"Terra" é reservado a transições (parte III — Método).

### Séries de dados

As cores de marca não passam no piso de croma para gráficos; por isso há tokens próprios,
validados com o validador de paletas (faixa de luminosidade, croma, separação para daltonismo,
visão normal, contraste):

| Tema | `--data-1` | `--data-2` | Resultado |
|---|---|---|---|
| claro (`#F5F3ED`) | `#1D754C` | `#C0843C` | ΔE CVD 11,1 · normal 22,3 · `--data-2` com contraste 2,86:1 |
| escuro (`#17241E`) | `#51A67C` | `#AC6820` | ΔE CVD 10,7 · normal 18,8 · contraste ≥ 3:1 |

Regra decorrente: **gráficos sempre com rótulos de valor visíveis** e tabela acessível oculta
(o componente `barChart` já faz as duas coisas). Texto de gráfico usa tokens de texto, nunca a cor
da série.

## 4. Tipografia

Duas famílias, ambas OFL, servidas localmente (`src/assets/fonts`, incorporadas ao build):

- **Newsreader** (variável, normal e itálico) — títulos, frases-chave, numerais grandes.
- **Geist** (variável) — texto, rótulos, legendas, dados.

| Token | Tamanho | Uso |
|---|---|---|
| `--fs-display` | 104 px | capa e aberturas |
| `--fs-h1` | 68 px | título de slide |
| `--fs-h2` | 50 px | subtítulo |
| `--fs-h3` | 36 px | título de bloco |
| `--fs-lead` | 34 px | texto de abertura |
| `--fs-body` | 28 px | texto corrido (mínimo para leitura na sala) |
| `--fs-small` | 23 px | texto secundário |
| `--fs-caption` | 20 px | legendas e fontes |
| `--fs-label` | 18 px | rótulos em caixa alta espaçada |
| `--fs-metric` | 132 px | número de destaque |

Entrelinhas: 1,04 (display), 1,1 (títulos), 1,38 (texto). Numerais tabulares em métricas (`.t-num`).
Títulos do PDF em CAIXA ALTA são convertidos para caixa de sentença por `sentenceCase`
(`src/core/text.js`), que preserva siglas (UFPR, SOG, LOD, PLY, GLB, DSR…) e nomes próprios
conforme a grafia do corpo do TCC.

## 5. Movimento

- Passos (`data-step="n"`) avançam manualmente; não há animação automática.
- Efeitos: padrão (surge com deslocamento de 14 px), `fade` (só opacidade), `dim` (elemento
  visível a 22 % até ser revelado — usado em sequências como o Protótipo A).
- O deslocamento usa a propriedade CSS `translate`, não `transform`, para não sobrescrever o
  atributo `transform` que posiciona elementos SVG.
- Duração `--t-step` 420 ms; **0 ms** com `prefers-reduced-motion`. Shift+→ salta para o estado
  final instantaneamente; voltar a um slide o mostra já no estado final.
- **Estados exclusivos** (Etapa 2): `data-step-until="n"` faz o elemento sair de cena depois do
  passo n (visível quando `data-step ≤ passo ≤ data-step-until`). Usado no slide 05 (três estados:
  Tecnologias · Etapas · Representação), com trilho de estado no cabeçalho e `printSteps` para
  uma página por estado no PDF.
- Única animação de entrada: as quatro etapas do slide 05 surgem escalonadas (≈ 0,9 s no total)
  apenas em avanço normal; não roda em saltos (Shift, voltar, número, hash), na impressão, nas
  miniaturas nem com movimento reduzido.

## 6. Componentes (`src/components`)

| Componente | Função | Regras de integridade |
|---|---|---|
| `academicFigure` | figura com legenda ABNT e zoom (lightbox) | legenda e fonte vêm de `data/figures.json`; o zoom mostra o mesmo arquivo exibido (figura original extraída do PDF ou o recorte do painel) |
| `createComparison` | comparação A × B | **cortina só quando `alignment = matched`** (mesmo enquadramento); caso contrário, lado a lado com aviso. Impressão: sempre lado a lado |
| `createVariantSwitcher` | referência × várias variantes (30k/60k/120k) | variante adotada marcada com selo; impressão em grade |
| `metric` | número de destaque | valor e página vêm de `data/research-data.json` |
| `barChart` | barras horizontais | rótulos de valor sempre visíveis, tabela acessível, sem eixo duplo |
| `localVideo` | vídeo local com pôster | sem autoplay; mudo por padrão; reprodução por botão ou clique; aviso visível se o arquivo faltar; na impressão, mostra o pôster |
| `splatField` | motivo gaussiano em canvas | só fora das evidências; cores amostradas da borda da imagem vizinha |
| `refsLine` · `speakerNotes` (`refs.js`) | linha de referências do slide; notas em blocos fixos (mensagem, pontos, referências, transição, tempo) | chamadas geradas de `data/references.json` (`cite`); nenhuma referência digitada à mão |
| `objectivesTrack` (`objectives.js`) | os quatro objetivos específicos como sequência a–d; modo `intro` (slide 03) e `review` (slide 22, com espaço para anotação por objetivo) | títulos são sínteses com os verbos do TCC; texto integral de `research-data` (`pesquisa.objetivo-a…d`) nas notas |
| `gsStepsSvg` · `gaussianSvg` (`gs-diagrams.js`) | redesenho esquemático da Figura 12 (quatro etapas, nomes exatos) e esquema dos atributos de uma gaussiana | identificados no slide como esquemas, com a fonte da Figura 12 (CoVince, adaptada); sem dados da pesquisa. O Protótipo A (`src/lab/lab-a.js`) foi preservado sem alteração |

Teclado: componentes interativos focados consomem apenas setas/Home/End (`data-captures-keys`);
PgUp/PgDn sempre navegam. Interação por ponteiro não move o foco, de modo que → continua
avançando a apresentação depois de um clique.

## 7. Evidências — regras invioláveis

- Sem filtros (nem em miniaturas de planejamento), sem recoloração, sem IA generativa, sem
  "melhoria" das reconstruções. Ampliações são indicadas na legenda (ex.: "ampliados 1,5×").
- Recortes de painéis vêm de `data/crops.json`, com procedência e alinhamento registrados.
- Resolução limitada à extraída do PDF (ex.: 745 px por painel nas Figuras 58–60); quando houver
  originais em maior resolução, substituir os arquivos mantendo os mesmos nomes.
- Toda imagem tem legenda curta e fonte; dados numéricos citam a página do TCC.
- Marcas institucionais: sem alteração de forma, cor ou proporção; aplicadas sobre faixa clara.
- Marcações sobre fotografias (slide 04): números e linhas em camada SVG separada, apontando
  apenas elementos visíveis; a legenda informa "numeração elaborada para esta apresentação".
- Detalhe ampliado (slide 06, Figura 18): recorte central dentro do mesmo quadro, sem ampliar além
  da resolução nativa, indicado na legenda; o zoom mostra a figura inteira.
- Exemplos externos (slide 06) levam a etiqueta "exemplos externos — não são o artefato desta
  pesquisa" e o tipo de ambiente (tour 360°, tour virtual, Gaussian Splatting na web).

## 8. Marcação de estado

- **Prévia de design** (borda tracejada amarela): protótipos do laboratório visual.
- **Pendente** (borda tracejada neutra): slides apenas planejados; mostram propósito, evidências
  previstas e tempo, nunca texto definitivo.
- PDFs: `apresentacao.pdf` exclui pendentes; `planejamento.pdf` os inclui marcados.

## 9. Impressão / PDF

`?print=…` monta todos os slides da seleção em páginas de 1920 × 1080, no estado final, sem
controles. Slides com estados mutuamente exclusivos declaram `printSteps` (o Protótipo B gera
duas páginas: comparação em grade e irregularidades da Fig. 61; o slide 05 gera três, uma por estado).
