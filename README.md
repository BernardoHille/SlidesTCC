# Defesa do TCC · apresentação

**Aplicabilidade do Gaussian Splatting na documentação digital de exposições museológicas:
desenvolvimento de um ambiente 3D interativo navegável**
Bernardo de Camargo Lenz Cesar Hille · orientação: Profª Dra. Isabella de Souza Sierra
Bacharelado em Expressão Gráfica · UFPR · defesa em 8 de dezembro de 2026, 10h30.

Experiência demonstrada: <https://solosnaescola.vercel.app/>

Apresentação própria em HTML/CSS/JS (Vite), palco 16:9 de 1920 × 1080 escalado para qualquer
tela, totalmente offline (fontes, imagens e código locais; nenhuma CDN ou serviço externo). Só a
demonstração do slide 24 usa a internet, em janela separada.

> **Estado: Etapa 6 de 7.** Prontos: os 24 slides principais, o material suplementar A1–A11 (fora da
> navegação principal, tecla A) e a contingência da demonstração (tecla C). A auditoria final de
> conteúdo, legibilidade e publicação (Etapa 6) foi concluída; resta a preparação da fala (Etapa 7).

## Abrir a apresentação

| Forma | Como | Testado |
|---|---|---|
| **Pasta `dist/` (recomendada)** | duplo clique em `abrir-apresentacao.bat`, ou abrir `dist/index.html` no Chrome/Edge | `file://` no Chrome e no Edge (headless): navegação, apresentador, fontes, imagens, impressão |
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
| → · PgDn · Espaço | avançar (passo ou slide); no slide 24, não avança mais |
| ← · PgUp | voltar (ao voltar de slide, ele aparece no estado final) |
| Shift + → / Shift + ← | ir ao estado final do slide / reiniciar os passos |
| Home · End | primeiro / último slide da trilha |
| número + Enter | ir ao slide (ex.: 1 2 Enter) |
| G | visão geral (miniaturas; Enter abre, Esc fecha) |
| F | tela cheia |
| B ou . | tela preta |
| N | janela do apresentador |
| E (slide 24) | abre a experiência em janela separada (o mesmo que o botão "Explorar a exposição") |
| A | índice do material suplementar (ver abaixo) |
| C | percurso em imagens, contingência da demonstração (C ou Esc volta) |
| ? ou H | ajuda |
| Esc | fechar sobreposição |

Endereços diretos: `#slide-01` … `#slide-24`, `#slide-a1` … `#slide-a11`, `#slide-c1` …
Componentes focados com Tab (cortina, alternador de variantes) usam as setas; PgUp/PgDn sempre
navegam. Clicar em botões não "prende" o foco: → continua avançando.

O laboratório visual da Etapa 1 (protótipos A, B e C) fica fora da versão de defesa. Para conferência,
abrir com `?lab` no endereço (`dist/index.html?lab#lab-a`); a tecla L e a aba da visão geral só
existem nesse modo e no servidor de desenvolvimento.

### Janela do apresentador (N)

Slide atual e próximo, notas, cronômetro manual (T inicia/pausa, R zera), tempo planejado
acumulado × decorrido, alertas aos 25 min (meta) e 30 min (máximo). O cronômetro só zera com R:
mudar de slide, abrir o material suplementar, a demonstração ou o percurso em imagens, ou recarregar
a janela, não o altera. As setas na janela do apresentador comandam a apresentação. A sincronização
usa BroadcastChannel e localStorage, sem rede; funciona também em `file://`.

## Material suplementar (A1–A11)

Onze slides de consulta para a arguição, fora da sequência 01–24 (→ no slide 24 não entra neles).

| | Conteúdo |
|---|---|
| A1 | Referências principais (as 50 citadas na apresentação, ABNT integral, por eixo) |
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
  se a página foi aberta direto num endereço do apêndice, volta ao 24.
- Os estados de cada slide avançam com → como nos slides principais; um trilho discreto mostra
  o estado atual.

## Demonstração e contingência

O botão "Explorar a exposição" do slide 24 (ou a tecla E) abre a experiência publicada numa
janela separada, com nome fixo: um novo acionamento traz a mesma janela de volta, sem recarregar a
cena. A apresentação não é recarregada; volta-se a ela com Alt+Tab (ou fechando a janela da
experiência). Slide, cronômetro, apresentador e índice continuam como estavam. Nenhum áudio é
reproduzido automaticamente pela apresentação.

Se a internet ou a aplicação falharem:

| | Alternativa | Como |
|---|---|---|
| A | Gravação local da experiência | Gravar manualmente a experiência e salvar em `public/assets/videos/demonstracao.mp4` (não versionado; `*.mp4` está no `.gitignore`), depois `npm run build`. Ela aparece como primeiro item do percurso em imagens, com controles e sem reprodução automática. **Ainda não gravada.** |
| B | Aplicação servida localmente | Numa cópia local do repositório da experiência que já tenha `node_modules` e o build de produção (`.next/`): `npx --no-install next start -p 3107` e abrir http://localhost:3107/. Sem build e sem alterações no repositório; o Next.js grava apenas cache em `.next/` (ignorado pelo Git dele). Conferido com a rede externa bloqueada: a cena e a visita carregam. |
| C | Percurso em imagens (tecla **C**) | 19 registros da aplicação documentados no TCC (Figuras 68 a 85 e 96), na ordem do roteiro da demonstração, cada um com a legenda e a fonte do TCC e a indicação "Registro documentado no TCC". São registros, não execução ao vivo. C ou Esc volta ao slide de onde se saiu; o índice (A) também dá acesso. |

## Versão local de defesa × versão pública

| | Local (máquina da defesa) | Pública (repositório e hospedagem estática) |
|---|---|---|
| Slides 01–24, A1–A11, percurso em imagens | sim | sim |
| Notas do apresentador | sim (`private/notes/`, fora do Git) | não: a janela do apresentador avisa que as notas não fazem parte da versão |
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
npm test                    # testes automatizados (file://, preview e arquivo único) → logs/test-report.json
npm run validate            # integridade de manifestos, arquivos, dimensões, licenças e ausência de URLs externas
npm run export:pdf          # PDFs em exports/ (ver abaixo)
npm run screenshots         # capturas 1920×1080 e 1366×768 em exports/screenshots/
npm run docs                # regenera documentation/presentation-plan.md e source-inventory.md
npm run data                # regenera data/figures.json a partir da extração e da curadoria
```

### PDFs (`npm run export:pdf`)

Uma página de 1920 × 1080 por slide, no estado final, comparadores lado a lado; slides com estados
exclusivos geram uma página por estado. Notas do apresentador nunca entram no PDF.

| Arquivo | Conteúdo |
|---|---|
| `exports/apresentacao.pdf` | os 24 slides principais (37 páginas: estados exclusivos em páginas próprias; QR Code e URL no slide 24) |
| `exports/apendice.pdf` | material suplementar A1–A11 (33 páginas, uma por estado) |
| `exports/planejamento.pdf`, `exports/apendice-planejamento.pdf` | os mesmos conjuntos com a marcação de status (de etapas anteriores) |
| `exports/previa-etapa1.pdf` | capa + Protótipos A, B (2 páginas) e C |

Também pelo navegador: `dist/index.html?print=main|appendix|plan|lab|preview` e Ctrl+P
(tamanho de página definido pelo CSS, margens nulas, gráficos de fundo ativados). Esse caminho
manual não foi testado; o caminho verificado é o script.

## Estrutura

```
data/               manifestos extraídos do PDF (figuras, recortes, tabelas, quadros, referências, dados)
public/assets/      figuras (original, optimized, crops, panels), marcas e páginas do roteiro (com PROVENANCE.md)
src/core/           palco, navegação, índice do material suplementar, apresentador, impressão, acesso a dados
src/components/     figura acadêmica, comparador, alternador, métrica, gráfico, vídeo, demonstração, referências/notas
src/slides/         plano (plan.js: fonte única da estrutura e dos tempos) e slides 01–24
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
  no A1; os direitos sobre essas imagens permanecem com seus titulares. Uso acadêmico.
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
