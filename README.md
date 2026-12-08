# Defesa do TCC · apresentação

**Aplicabilidade do Gaussian Splatting na documentação digital de exposições museológicas:
desenvolvimento de um ambiente 3D interativo navegável**
Bernardo de Camargo Lenz Cesar Hille · orientação: Profª Dra. Isabella de Souza Sierra
Bacharelado em Expressão Gráfica · UFPR · defesa em 8 de dezembro de 2026, 10h30.

Experiência demonstrada: <https://solosnaescola.vercel.app/>

Apresentação própria em HTML/CSS/JS (Vite), palco 16:9 de 1920 × 1080 escalado para qualquer
tela, totalmente offline (fontes, imagens e código locais; nenhuma CDN ou serviço externo). Só a
demonstração usa a internet, em janela separada.

> **Estado: apresentação definitiva de defesa.** A versão padrão é a definitiva: 16 slides, um estado
> por slide, 12 min 45 s planejados (9 min 45 s de exposição + 3 min de demonstração), com o material
> suplementar A01–A50 (tecla A), que guarda os slides completos da versão consolidada. Os tempos são
> metas para um novo ensaio cronometrado, não durações validadas. A versão consolidada (18 slides)
> passou a `?version=consolidada`, sem alterações. A defesa de 15 minutos
> (revisão de síntese, 18 slides) passou a `?version=15min`; a revisão anterior dela, de 19 slides,
> está na tag `v3.0-defesa-15min-19slides`. A defesa de 20 minutos continua em `?version=20min` (tag
> `v2.0-defesa-20min`) e a versão completa de 24 slides em `?version=complete` (tag
> `v1.0-apresentacao-completa`). Ensaio cronometrado da apresentação definitiva: pendente.

## Versões da apresentação

| Versão | Endereço | Slides | Tempo planejado |
|---|---|---|---|
| **Definitiva (padrão)** | `dist/index.html#slide-01` · <https://slides-tcc-nine.vercel.app/> (também `?version=definitiva`) | 16, um estado cada; suplementares A01–A50 | 12 min 45 s (meta para ensaio; limite 15 min) |
| Consolidada | `dist/index.html?version=consolidada#slide-01` · <https://slides-tcc-nine.vercel.app/?version=consolidada> | 18, um estado cada; suplementares A01–A28 e conteúdos a definir P1–P6 | 12 min 50 s provisórios (meta 15 min), máximo 30 min |
| Defesa de 15 min | `dist/index.html?version=15min#slide-01` · <https://slides-tcc-nine.vercel.app/?version=15min> | 18, um estado cada; suplementares A01–A28 | 12 min 30 s (meta 15 min), máximo 30 min |
| Defesa de 20 min | `dist/index.html?version=20min#slide-01` · <https://slides-tcc-nine.vercel.app/?version=20min> | 19, um estado cada; apêndice A1–A11 | 20 min (meta), máximo 30 min |
| Completa | `dist/index.html?version=complete#slide-01` · <https://slides-tcc-nine.vercel.app/?version=complete> | 24, com estados internos; apêndice A1–A11 | 25 min (meta), máximo 30 min |

A troca também pode ser feita pelo índice do material suplementar (tecla **A** → o rodapé mostra as
outras quatro versões), que recarrega a página no slide 01 da versão escolhida. Na revisão de síntese
da versão de 15 min, os slides 02 a 17 são módulos próprios em `src/short/`, com menos texto
expositivo e imagens maiores; a capa e a demonstração reaproveitam módulos existentes. O que saiu dos
slides principais (configurações completas, capturas inteiras, tempos, contagens detalhadas, listas
completas, objetivos detalhados) está no material suplementar, e o antigo slide 16 (condições
tecnológicas) passou a A24. Nada foi removido das versões de 20 min e completa (ver
`documentation/presentation-plan.md`).

| Revisão de síntese | Anterior (tag `v3.0-defesa-15min-19slides`) | Atual |
|---|---|---|
| Slides principais | 19 | 18 |
| Palavras expositivas nos slides (sem créditos e referências) | 2.565 | 1.250 |
| Tempo planejado | 14 min 05 s | 12 min 30 s (11:00 de exposição + 1:30 de demonstração) |
| Fala da parte expositiva (roteiro) | 1.510 palavras | 1.106 palavras |
| Material suplementar | A01–A23 | A01–A28 |

O tempo planejado é uma estimativa; só fica validado depois de um ensaio oral cronometrado. Comparação
lado a lado, slide a slide, em `exports/comparacao-sintese/` (local).

### Apresentação definitiva de defesa (padrão)

Revisão de objetividade, síntese visual e controle de tempo feita a partir da versão consolidada, sem
alterá-la. São 16 slides, cada um num arquivo próprio em `src/definitive/` (gNN), com estilos em
`src/styles/definitive/gNN.css`: mudar um slide da definitiva não muda nenhum slide das outras
versões. A capa, a pergunta com os objetivos, a comparação dos treinamentos e a demonstração
reaproveitam módulos existentes; os demais foram recompostos com menos texto e imagens maiores, na
mesma linguagem visual. A primeira revisão tinha 14 slides; a pedido do autor, a exposição-caso e a
aquisição (06 e 07) e a preparação no Spirula Studio (08 e 09) passaram a dois slides cada, sem
aumentar o tempo, e a comparação dos treinamentos (10) voltou à composição da versão consolidada.

| Slide | Título | Origem na consolidada | Tempo máximo | Acumulado |
|---|---|---|---|---|
| 01 | Capa | 01 | 10 s | 0:10 |
| 02 | Problematização | 02 e a ideia do 04 | 30 s | 0:40 |
| 03 | Pergunta de pesquisa e objetivos | 03 | 30 s | 1:10 |
| 04 | Digitalização 3D e Gaussian Splatting | 05 | 45 s | 1:55 |
| 05 | Design Science Research | 07 | 35 s | **2:30** |
| 06 | Exposição Didática de Solos | 08 | 20 s | 2:50 |
| 07 | Aquisição das imagens | 09 | 25 s | 3:15 |
| 08 | Preparação dos dados no Spirula Studio | 10 | 35 s | 3:50 |
| 09 | Preparação dos dados: resultados intermediários | 11 | 30 s | 4:20 |
| 10 | Três treinamentos, a mesma fotografia | 12 | 60 s | **5:20** |
| 11 | Otimização para o navegador | 13 | 50 s | 6:10 |
| 12 | Modelagem complementar | 14 | 50 s | 7:00 |
| 13 | O artefato desenvolvido | 16 | 45 s | **7:45** |
| 14 | Avaliação do artefato | 18 | 60 s | 8:45 |
| 15 | Discussão, contribuição e conclusão | 17 e a conclusão | 60 s | **9:45** |
| 16 | Demonstração e agradecimentos | demonstração | 180 s | **12:45** |

Em negrito, os pontos de controle do ensaio. A janela do apresentador (N) mostra o previsto acumulado
de cada slide e o restante até 15 min; nada disso aparece na tela projetada.

| Comparação | Consolidada | Definitiva |
|---|---|---|
| Slides principais | 18 | 16 |
| Palavras expositivas nos slides (sem créditos e referências) | 2.023 | 1.026 (redução de 49%) |
| Palavras em créditos e referências | 1.215 | 569 |
| Tempo planejado | 12 min 50 s provisórios | 12 min 45 s (9:45 de exposição + 3:00 de demonstração) |
| Fala da parte expositiva (roteiro, com transições) | sem roteiro | 1.044 palavras |
| Material suplementar | A01–A28 e P1–P6 | A01–A50 |

Contagem feita no navegador, slide a slide, pelo texto visível do palco. Nenhum conteúdo saiu da
apresentação: os slides 02 a 18 da consolidada estão inteiros em A29–A45 e os conteúdos P1 a P5 em
A46–A50, depois dos suplementares A01–A28, que mantêm a numeração. Os slides 04 (documentar uma
exposição), 06 (uma reconstrução ainda não é um ambiente de consulta) e 15 (condições tecnológicas)
da consolidada estão em A31, A33 e A42. Ficam acima de 50 palavras os slides que levam textos que
precisam aparecer inteiros: 03 (pergunta e objetivo geral), 08 e 09 (as nove etapas, o papel de cada
modelo e os indicadores), 10 (comparação dos treinamentos), 14 (matriz dos 12 requisitos) e 15
(resposta e contribuição).

### Versão consolidada (`?version=consolidada`)

Seleção dos slides das três versões anteriores, na ordem definida pelo autor, sem alterar as versões
de origem. Cada slide é um arquivo próprio em `src/final/` (kNN), com estilos próprios em
`src/styles/final/kNN.css` quando o slide foi recomposto: mudar um slide da versão consolidada não
muda nenhum outro, nem os slides das outras versões. Os slides preservados "como estão" reexportam o
módulo de origem; os que tinham estados internos são fixados no estado impresso no PDF de origem
(`src/core/static.js`), sem passos ocultos. Origem por página física do PDF: A =
`exports/apresentacao-completa.pdf`, B = `exports/apresentacao-defesa-15min.pdf`, C =
`exports/apresentacao-defesa-20min.pdf`.

| Slide | Título | Origem |
|---|---|---|
| 01 | Capa | A p. 1 |
| 02 | Introdução e problematização | A p. 2 |
| 03 | Pergunta de pesquisa e objetivos | A p. 3 |
| 04 | Documentar uma exposição | A p. 4 |
| 05 | Digitalização 3D e Gaussian Splatting | B p. 5 + A p. 7 (Figura 13) |
| 06 | Uma reconstrução ainda não é um ambiente de consulta | A p. 8 |
| 07 | Design Science Research | B p. 6 |
| 08 | Exposição Didática de Solos | B p. 7 + A p. 10 |
| 09 | 270 tomadas 360° em duas passagens | A p. 11 + A p. 12 + B p. 7 |
| 10 | Preparação dos dados no Spirula Studio | A p. 13 + B p. 8 |
| 11 | Preparação dos dados no Spirula Studio: resultados intermediários | A p. 14 + B p. 8 |
| 12 | Três treinamentos, a mesma fotografia | B p. 10 (reúne A p. 15–16) |
| 13 | Do arquivo de 742,8 MB ao navegador | B p. 11 + A p. 17–18 |
| 14 | Modelagem complementar | B p. 12 (reúne A p. 19–20) |
| 15 | Condições tecnológicas que viabilizaram o artefato | A p. 32 |
| 16 | O artefato desenvolvido | B p. 13 + A p. 21–24 |
| 17 | Potencialidades e limitações do Gaussian Splatting | C p. 15 |
| 18 | O que a avaliação verificou e o que não verificou | B p. 14 + A p. 26–27 |

Os conteúdos ainda não definidos ficam fora da sequência principal, no fim do material suplementar
desta versão (tecla **A**, faixa "Conteúdos a definir"): P1 parâmetros de treinamento (B p. 9), P2 o
tamanho da produção (A p. 25), P3 generalização e diretrizes (B p. 16), P4 retomada dos objetivos
(A p. 34), P5 conclusão e trabalhos futuros (B p. 17) e P6 demonstração e agradecimentos (B p. 18).
Os tempos do apresentador são provisórios até o ensaio cronometrado.

## Abrir a apresentação

| Forma | Como | Testado |
|---|---|---|
| **Pasta `dist/` (recomendada)** | duplo clique em `abrir-apresentacao.bat`, ou abrir `dist/index.html` no Chrome/Edge | `file://` no Chrome e no Edge (headless): navegação, apresentador, fontes, imagens, impressão |
| Versão consolidada | `abrir-apresentacao.bat consolidada`, ou `dist/index.html?version=consolidada#slide-01` no Chrome/Edge | `file://` no Chrome (headless); lançador em modo de simulação (`DRYRUN=1`) |
| Versão de 15 min | `abrir-apresentacao.bat 15min`, ou `dist/index.html?version=15min#slide-01` no Chrome/Edge | `file://` no Chrome (headless); lançador em modo de simulação (`DRYRUN=1`) |
| Servidor local | `abrir-apresentacao.bat servidor` ou `npm run preview` → http://localhost:4173 | Chrome (headless) |
| Arquivo único | `abrir-apresentacao.bat unico` ou abrir `dist-standalone/defesa-tcc.html` (≈ 44 MB, imagens incorporadas) | `file://` no Chrome (headless) |

Para levar a outro computador: copiar a pasta `dist/` inteira (`index.html` + `assets/`) ou só o
arquivo único. Não é preciso Node.js para apresentar. Firefox e Safari não foram testados, nem o
projetor da sala.

O lançador `.bat` procura o Chrome e depois o Edge; se `dist/` não existir e houver Node.js,
gera a apresentação antes. A detecção do navegador e dos caminhos foi testada em modo de
simulação (`DRYRUN=1`); a abertura da janela em si não foi automatizada.

## Atalhos

| Tecla | Ação |
|---|---|
| → · PgDn · Espaço | avançar (passo ou slide); no último slide (19 nas defesas; 24 na versão completa), não avança mais |
| ← · PgUp | voltar (ao voltar de slide, ele aparece no estado final) |
| Shift + → / Shift + ← | ir ao estado final do slide / reiniciar os passos |
| Home · End | primeiro / último slide da trilha |
| número + Enter | ir ao slide (ex.: 1 2 Enter) |
| G | visão geral (miniaturas; Enter abre, Esc fecha) |
| F | tela cheia |
| B ou . | tela preta |
| N | janela do apresentador |
| E (último slide) | abre a experiência em janela separada (o mesmo que o botão "Explorar a exposição") |
| A | índice do material suplementar (ver abaixo) |
| C | percurso em imagens, contingência da demonstração (C ou Esc volta) |
| ? ou H | ajuda |
| Esc | fechar sobreposição |

Endereços diretos: `#slide-01` … `#slide-19` (defesas; `?version=complete#slide-01` … `#slide-24` na
versão completa; `#slide-01` … `#slide-16` na definitiva), `#slide-a01` … `#slide-a28` (suplementares das versões definitiva, consolidada e de 15 min; `#slide-a29` … `#slide-a50` na definitiva; `#slide-p1` … `#slide-p6` na consolidada), `#slide-a1` …
`#slide-a11` (apêndice das versões de 20 min e completa, com `?version=20min` ou `?version=complete`),
`#slide-c1` …
Componentes focados com Tab (cortina, alternador de variantes) usam as setas; PgUp/PgDn sempre
navegam. Clicar em botões não "prende" o foco: → continua avançando.

O laboratório visual da Etapa 1 (protótipos A, B e C) fica fora da versão de defesa. Para conferência,
abrir com `?lab` no endereço (`dist/index.html?lab#lab-a`); a tecla L e a aba da visão geral só
existem nesse modo e no servidor de desenvolvimento.

### Janela do apresentador (N)

Slide atual e próximo, notas, cronômetro manual (T inicia/pausa, R zera) e, na trilha principal:
tempo neste slide × previsto, previsto acumulado (início → fim do slide, do total planejado: 12:30 na
versão de 15 min, 20:00 na de 20 min), diferença entre o real e o previsto (zero enquanto o tempo
decorrido estiver dentro da janela prevista do slide) e tempo restante até a meta (15, 20 ou 25 min).
Um fio amarelo sob a miniatura indica slide acima do tempo previsto; alertas na meta e aos 30 min
(máximo). Nada avança nem para automaticamente. O cronômetro só zera com R:
mudar de slide, abrir o material suplementar, a demonstração ou o percurso em imagens, ou recarregar
a janela, não o altera. As setas na janela do apresentador comandam a apresentação. A sincronização
usa BroadcastChannel e localStorage, sem rede; funciona também em `file://`.

Na versão de 15 min, as notas de cada slide começam pelo roteiro oral (TEMPO com o acumulado, FALA
SUGERIDA, INDICAR, TRANSIÇÃO e SE ESTIVER ATRASADO) e seguem com o apoio para a arguição. O mesmo
roteiro, reunido, fica em `private/roteiro-15min.md` (gerado das notas por
`node private/tools/build-roteiro.mjs`) e a versão com palavras-chave em
`private/roteiro-15min-resumo.md`; nada disso entra no repositório público.

## Material suplementar da versão de 15 min (A01–A28)

Vinte e oito slides de consulta para a arguição, fora do tempo e da sequência principal (→ no último
slide não entra neles). Os novos ficam em `src/short/` (x03–x07, x09, x11, x14–x17, x19); x24, x25,
x26 e x28 preservam slides detalhados da revisão anterior (parâmetros anotados, artefato,
potencialidades e limitações, conclusão com objetivos), e os demais reaproveitam o antigo slide 06, o
antigo slide de condições tecnológicas e o apêndice A1–A11. A chave interna (xNN) é estável; o número
exibido vem da posição na lista.

| | Conteúdo | | Conteúdo |
|---|---|---|---|
| A01 | Exemplos de ambientes interativos (antigo slide 06) | A15 | Arquitetura da aplicação web |
| A02 | Configurações de captura | A16 | Colisão, interação e navegação guiada |
| A03 | Configuração completa da preparação (Quadro 5 e interface) | A17 | Controle automático da qualidade gráfica |
| A04 | Segmentação e máscaras (SAM 3) | A18 | Modelagem complementar: outros exemplos |
| A05 | Correspondências e alinhamento | A19 | Artefato: componentes e dimensão (slide anterior) |
| A06 | Reconstrução densa e mapas geométricos | A20 | Matriz de requisitos |
| A07 | Configuração completa do treinamento (Quadro 6, config.json) | A21 | Inspeção documental (oito unidades) |
| A08 | Registro anotado da configuração do treinamento (slide anterior) | A22 | Tempos de produção e processamento |
| A09 | Diferenças entre os ensaios de treinamento | A23 | Potencialidades e limitações: detalhamento (slide anterior) |
| A10 | Evolução das reconstruções | A24 | Condições tecnológicas (antigo slide 16) |
| A11 | Comparações detalhadas entre os treinamentos | A25 | Uso da IA e contribuição autoral |
| A12 | Tratamento no SuperSplat | A26 | Diretrizes e generalização (as oito integrais) |
| A13 | Otimização e níveis de detalhe | A27 | Objetivos, evidências e trabalhos futuros (slide anterior) |
| A14 | Redução uniforme e adaptativa (PSNR) | A28 | Referências (as citadas nesta versão) |

O índice (tecla A) mostra os 28 em três colunas; número + Enter abre direto (A, 0, 7, Enter → A07).

## Apêndice das versões de 20 min e completa (A1–A11)

Onze slides de consulta para a arguição, fora da sequência principal (→ no último slide não entra neles).

| | Conteúdo |
|---|---|
| A1 | Referências principais (as citadas na apresentação, ABNT integral, por eixo) |
| A2 | Configurações da Insta360 X5 |
| A3 | Configurações de preparação dos dados |
| A4 | Parâmetros dos treinamentos |
| A5 | Comparações detalhadas das reconstruções (tamanho nativo, detalhe sincronizado) |
| A6 | Gaussianas por LOD |
| A7 | Resultados de PSNR |
| A8 | Matriz completa de requisitos |
| A9 | Tempos de desenvolvimento |
| A10 | Diretrizes da DSR |
| A11 | Uso da IA e contribuição autoral |

- **A** abre o índice sem sair do slide atual. ↑ ↓ escolhem (← → trocam de coluna), Enter abre;
  número + Enter abre direto (A, 1, 1, Enter → A11). Esc ou A fecha sem navegar.
- Dentro do material suplementar, **A, Enter** volta ao slide de onde se saiu (no estado final);
  se a página foi aberta direto num endereço do apêndice, volta ao último slide (19; 24 na completa).
- O rodapé do índice leva à outra versão da apresentação (defesa ↔ completa).
- Os estados de cada slide avançam com → como nos slides principais; um trilho discreto mostra
  o estado atual.

## Demonstração e contingência

Na apresentação definitiva, a demonstração tem 3 min no slide 16: entrada (20 s), navegação e minimapa
(30 s), seleção da estante de rochas (20 s), inspeção e manipulação de um modelo (40 s), animação e
narração (50 s) e encerramento (20 s). A aplicação não tem endereço direto para um módulo: o acesso
rápido é a tecla M (mapa e visita), o catálogo e "Ir para esta etapa", e convém deixar a experiência
aberta e carregada antes da defesa. O roteiro fica nas notas do slide 16 e em `private/`.

Na versão de 15 min, a demonstração tem 1 min 30 s e fica num único módulo (entrada, minimapa, seleção
e inspeção da Caixa 1 em Formação do Solo, mudança de etapa, encerramento); o roteiro está nas notas
do slide 19.

O botão "Explorar a exposição" do último slide (19; 24 na versão completa) ou a tecla E abre a experiência publicada numa
janela separada, com nome fixo: um novo acionamento traz a mesma janela de volta, sem recarregar a
cena. A apresentação não é recarregada; volta-se a ela com Alt+Tab (ou fechando a janela da
experiência). Slide, cronômetro, apresentador e índice continuam como estavam. Nenhum áudio é
reproduzido automaticamente pela apresentação.

Se a internet ou a aplicação falharem:

| | Alternativa | Como |
|---|---|---|
| A | Gravação local da experiência | Gravar manualmente a experiência e salvar em `public/assets/videos/demonstracao.mp4` (não versionado; `*.mp4` está no `.gitignore`), depois `npm run build`. Ela aparece como primeiro item do percurso em imagens, com controles e sem reprodução automática. **Ainda não gravada.** |
| B | Aplicação servida localmente | Numa cópia local do repositório da experiência que já tenha `node_modules` e o build de produção (`.next/`): `npx --no-install next start -p 3107` e abrir http://localhost:3107/. Sem build e sem alterações no repositório; o Next.js grava apenas cache em `.next/` (ignorado pelo Git dele). Conferido com a rede externa bloqueada (5 e 7 dez. 2026, na máquina do autor): servidor pronto em cerca de 2 s, a cena e a visita carregam, nenhuma requisição externa. Atalho local: `private/contingencia-b-solosnaescola.bat`. |
| C | Percurso em imagens (tecla **C**) | 19 registros da aplicação documentados no TCC (Figuras 68 a 85 e 96), na ordem do roteiro da demonstração, cada um com a legenda e a fonte do TCC e a indicação "Registro documentado no TCC". São registros, não execução ao vivo. C ou Esc volta ao slide de onde se saiu; o índice (A) também dá acesso. |

## Versão local de defesa × versão pública

| | Local (máquina da defesa) | Pública (repositório e hospedagem estática) |
|---|---|---|
| Defesas de 15 e 20 min (01–19), versão completa (01–24), A01–A23, A1–A11, percurso em imagens | sim | sim |
| Notas do apresentador e roteiros orais (definitiva e 15 min) | sim (`private/`, fora do Git) | não: a janela do apresentador avisa que as notas não fazem parte da versão |
| Gravação local da demonstração | se existir em `public/assets/videos/` | não |
| Roteiro da demonstração e atalhos de contingência pessoais | `private/` | não |

As notas ficam em `private/notes/*.js` (uma por slide) e entram no build pelo módulo virtual
`virtual:private-notes` somente quando a pasta existe. `PUBLIC_BUILD=1` força a exclusão mesmo com a
pasta presente. `npm run build:public` gera `dist-public/` assim, e o teste automatizado confere que
nenhum trecho das notas e nenhum caminho da máquina aparecem nesse build.

### Versões publicadas

Num clone limpo do repositório não há `private/` nem vídeos, então o build padrão já é a versão
pública (sem notas do apresentador):

- **Vercel**: <https://slides-tcc-nine.vercel.app/> · Framework: Vite · Build Command:
  `npm run build` · Output Directory: `dist` · Node.js 22. Nenhuma variável de ambiente é necessária.
- **GitHub Pages**: <https://bernardohille.github.io/SlidesTCC/>, publicado pelo workflow
  `.github/workflows/pages.yml` a cada push na `main` (fonte do Pages: GitHub Actions). Os caminhos
  são relativos, então o subcaminho `/SlidesTCC/` funciona sem configuração.
- Qualquer servidor de arquivos estáticos: publicar o conteúdo de `dist/` (ou de `dist-public/`,
  se gerado numa máquina que tem o material privado).

A apresentação não depende do GitHub nem da hospedagem durante a defesa: a versão local abre
por `file://`.

## Comandos (desenvolvimento)

Requisitos: Node.js 22 (testado com 22.23.1) e Chrome ou Edge instalados (para testes e PDF;
nenhum navegador é baixado). Python 3 com PyMuPDF/Pillow apenas para regenerar os dados a partir do PDF.

```bash
npm ci                      # uma vez (precisa de internet só nesta etapa)
npm run dev                 # servidor de desenvolvimento em http://localhost:5173
npm run build               # gera dist/ (index.html com código, estilos e fontes incorporados + assets/)
npm run build:public        # gera dist-public/ sem notas privadas nem gravação local
npm run build:standalone    # gera dist-standalone/defesa-tcc.html (arquivo único)
npm run preview             # serve dist/ em http://localhost:4173
npm test                    # testes automatizados (file://, preview e arquivo único; versões completa, de 15 e de 20 min, consolidada e definitiva) → logs/test-report.json
npm run validate            # integridade de manifestos, arquivos, dimensões, licenças e ausência de URLs externas
npm run export:pdf          # PDFs em exports/ (ver abaixo)
npm run screenshots         # capturas 1920×1080, 1366×768 e 2560×1440 em exports/screenshots/ (15 min), exports/screenshots/20min/, exports/screenshots/completa/, exports/screenshots/consolidada/ e exports/screenshots/definitiva/
npm run docs                # regenera documentation/presentation-plan.md e source-inventory.md
npm run data                # regenera data/figures.json a partir da extração e da curadoria
```

### PDFs (`npm run export:pdf`)

Uma página de 1920 × 1080 por slide, no estado final, comparadores lado a lado; slides com estados
exclusivos geram uma página por estado. Notas do apresentador nunca entram no PDF.

| Arquivo | Conteúdo |
|---|---|
| `exports/apresentacao-definitiva.pdf` | apresentação definitiva (padrão): 16 páginas, uma por slide |
| `exports/apresentacao-definitiva-com-suplementares.pdf` | apresentação definitiva seguida de A01–A50 (uma página por estado) |
| `exports/apresentacao-consolidada.pdf` | versão consolidada: 18 páginas, uma por slide |
| `exports/apresentacao-consolidada-com-suplementares.pdf` | versão consolidada seguida de A01–A28 e P1–P6 (uma página por estado) |
| `exports/apresentacao-defesa-15min.pdf` | versão de 15 min: 18 páginas, uma por slide (QR Code e URL no slide 18) |
| `exports/apresentacao-defesa-15min-com-suplementares.pdf` | versão de 15 min com o material suplementar: 72 páginas (18 slides + A01–A28, uma página por estado) |
| `exports/apresentacao-defesa-20min.pdf` | versão de 20 min: 19 páginas, uma por slide (QR Code e URL no slide 19) |
| `exports/apresentacao-completa.pdf` | versão completa: 24 slides em 37 páginas (estados exclusivos em páginas próprias) |
| `exports/apresentacao-suplementares.pdf` | material suplementar A1–A11 (33 páginas, uma por estado) |
| `exports/planejamento.pdf`, `exports/apendice-planejamento.pdf` | versão completa e apêndice com a marcação de status (de etapas anteriores) |
| `exports/previa-etapa1.pdf` | capa + Protótipos A, B (2 páginas) e C |

Também pelo navegador: `dist/index.html?print=main|appendix|full|plan|lab|preview` (`full` = principais
+ suplementares; sem parâmetro, a apresentação definitiva; acrescentar `&version=consolidada`, `&version=15min`, `&version=20min` ou `&version=complete` para as outras versões) e Ctrl+P
(tamanho de página definido pelo CSS, margens nulas, gráficos de fundo ativados). Esse caminho
manual não foi testado; o caminho verificado é o script.

## Estrutura

```
data/               manifestos extraídos do PDF (figuras, recortes, tabelas, quadros, referências, dados)
public/assets/      figuras (original, optimized, crops, panels), marcas e páginas do roteiro (com PROVENANCE.md)
src/core/           palco, navegação, índice do material suplementar, apresentador, impressão, acesso a dados
src/components/     figura acadêmica, comparador, alternador, métrica, gráfico, vídeo, demonstração, referências/notas
src/slides/         plano (plan.js: fonte única da estrutura e dos tempos das duas versões) e slides 01–24 da versão completa
src/defense/        slides condensados da versão de 20 min (01 e 19 reutilizam a capa e a demonstração)
src/short/          slides novos ou revistos da versão de 15 min (fNN) e seus suplementares novos (xNN)
src/definitive/     apresentação definitiva de defesa (padrão): um arquivo por slide (gNN), estilos em src/styles/definitive/
src/final/          versão consolidada: um arquivo por slide (kNN), estilos em src/styles/final/
src/appendix/       material suplementar A1–A11
src/contingency/    percurso em imagens (contingência da demonstração)
src/lab/            protótipos A (conceitual), B (técnico), C (impacto); só com ?lab
src/styles/         tokens.css (identidade) e estilos
scripts/            extração, manifestos, testes, PDF, capturas, validação, build público, documentação
documentation/      design-system.md, source-inventory.md, presentation-plan.md
private/            (local, fora do Git) notas do apresentador e anotações de preparação
```

## Créditos e direitos

- Texto, dados, quadros, tabelas e figuras: TCC do autor (UFPR, 2026). Cada figura é exibida com o
  número, o título, a página e a fonte do TCC. As figuras de terceiros (museus, instituições, autores
  citados e o roteiro da exposição) mantêm a atribuição do TCC, e as respectivas referências estão
  no A1 (A28 na versão de 15 min); os direitos sobre essas imagens permanecem com seus titulares. Uso
  acadêmico.
- Capturas de tela do Spirula Studio e do SuperSplat (`public/assets/figures/screens/`): recortes de
  capturas originais do autor, sem edição de pixels; os contornos e números sobre elas são desenhados
  pela apresentação e identificados como anotação. Caminhos locais de pastas foram deixados fora dos recortes.
- Marcas da UFPR e do Programa Solo na Escola: procedência em `public/assets/logos/PROVENANCE.md`.
- Páginas do roteiro da exposição: procedência em `public/assets/roteiro/PROVENANCE.md`.
- Fontes Geist e Newsreader: SIL Open Font License 1.1 (`src/assets/fonts/LICENSE-*.txt`).
- QR Code gerado localmente (pacote `qrcode`), sem serviço externo.

## Integridade dos dados

- Todo número, configuração, resultado e citação exibidos vêm de `data/*.json`, com página do TCC
  e trecho literal conferido automaticamente contra o PDF. Componentes não reescrevem valores.
- Dados que o TCC declara indeterminados ou parciais estão marcados como tais e não são completados.
- Evidências sem filtros, sem recoloração, sem IA generativa e sem ampliação além do tamanho original.
  Cortina (slider) apenas para pares com o mesmo enquadramento; os demais, lado a lado.
- O PDF original e o repositório do artefato não foram modificados.
