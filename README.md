# Defesa do TCC — apresentação

**Aplicabilidade do Gaussian Splatting na documentação digital de exposições museológicas:
desenvolvimento de um ambiente 3D interativo navegável**
Bacharelado em Expressão Gráfica · UFPR · defesa em 8 de dezembro de 2026, 10h30.

Apresentação própria em HTML/CSS/JS (Vite), palco 16:9 de 1920 × 1080 escalado para qualquer
tela, totalmente offline (fontes, imagens e código locais; nenhuma CDN ou serviço externo).

> **Estado: Etapa 2 de 7.** Prontos: infraestrutura, materiais, identidade visual e os slides
> definitivos **01–06** (capa, introdução, objetivos e fundamentação teórica). Os slides 07–24 e o
> apêndice estão **pendentes** e aparecem marcados como tal, mostrando apenas o planejamento. Os três
> protótipos da Etapa 1 continuam no laboratório visual (tecla L), fora da navegação principal.
> Ver `documentation/progress.md`.

## Abrir a apresentação

| Forma | Como | Testado |
|---|---|---|
| **Pasta `dist/` (recomendada)** | duplo clique em `abrir-apresentacao.bat`, ou abrir `dist/index.html` no Chrome/Edge | `file://` no Chrome 158 e no Edge 158 (headless): navegação, apresentador, fontes, imagens, impressão |
| Servidor local | `abrir-apresentacao.bat servidor` ou `npm run preview` → http://localhost:4173 | Chrome 158 |
| Arquivo único | `abrir-apresentacao.bat unico` ou abrir `dist-standalone/defesa-tcc.html` (≈ 44 MB, imagens incorporadas) | `file://` no Chrome 158 |

Para levar a outro computador: copiar a pasta `dist/` inteira (`index.html` + `assets/`) ou só o
arquivo único. Não é preciso Node.js para apresentar. Firefox e Safari não foram testados.

O lançador `.bat` procura o Chrome e depois o Edge; se `dist/` não existir e houver Node.js,
gera a apresentação antes. (A detecção do navegador e dos caminhos foi testada em modo de
simulação, `DRYRUN=1`; a abertura da janela em si não foi automatizada.)

## Atalhos

| Tecla | Ação |
|---|---|
| → · PgDn · Espaço | avançar (passo ou slide) |
| ← · PgUp | voltar (ao voltar de slide, ele aparece no estado final) |
| Shift + → / Shift + ← | ir ao estado final do slide / reiniciar os passos |
| Home · End | primeiro / último slide da trilha |
| número + Enter | ir ao slide (ex.: 1 2 Enter) |
| G | visão geral (miniaturas; Enter abre, Esc fecha) |
| F | tela cheia |
| B ou . | tela preta |
| N | janela do apresentador |
| A | apêndice (entra; A de novo volta ao ponto de saída) |
| L | laboratório visual (prévias de design) |
| ? ou H | ajuda |
| Esc | fechar sobreposição |

Endereços diretos: `#slide-01` … `#slide-24`, `#slide-a1` … `#slide-a11`, `#lab-a`, `#lab-b`, `#lab-c`.
Componentes focados com Tab (cortina, alternador de variantes) usam as setas; PgUp/PgDn sempre
navegam. Clicar em botões não "prende" o foco: → continua avançando.

### Janela do apresentador (N)

Slide atual e próximo, notas, cronômetro manual (T inicia/pausa, R zera; persiste se a janela for
recarregada), tempo planejado acumulado × decorrido, alertas aos 25 min (meta) e 30 min (máximo).
As setas na janela do apresentador comandam a apresentação. A sincronização usa BroadcastChannel
e localStorage, sem rede; funciona também em `file://`.

## Comandos (desenvolvimento)

Requisitos: Node.js 22 (testado com 22.23.1) e Chrome ou Edge instalados (para testes e PDF;
nenhum navegador é baixado). Python 3 com PyMuPDF/Pillow apenas para regenerar os dados a partir do PDF.

```bash
npm install                 # uma vez (precisa de internet só nesta etapa)
npm run dev                 # servidor de desenvolvimento em http://localhost:5173
npm run build               # gera dist/ (index.html com código, estilos e fontes incorporados + assets/)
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
exclusivos (Protótipo B, slide 05) geram uma página por estado. Notas do apresentador nunca entram no PDF.

| Arquivo | Conteúdo |
|---|---|
| `exports/apresentacao.pdf` | slides principais prontos (pendentes excluídos — hoje, 01–06 em 8 páginas: o 05 sai em 3 estados) |
| `exports/planejamento.pdf` | os 24 slides principais, pendentes marcados (26 páginas) |
| `exports/apendice.pdf` | apêndice pronto (não gerado enquanto não houver slide pronto) |
| `exports/apendice-planejamento.pdf` | apêndice completo, pendentes marcados |
| `exports/previa-etapa1.pdf` | capa + Protótipos A, B (2 páginas) e C |

Também pelo navegador: `dist/index.html?print=main|plan|appendix|lab|preview` e Ctrl+P
(tamanho de página definido pelo CSS, margens nulas, gráficos de fundo ativados). Esse caminho
manual não foi testado; o caminho verificado é o script.

## Estrutura

```
data/               manifestos extraídos do PDF (figuras, recortes, tabelas, quadros, referências, dados)
public/assets/      figuras (original, optimized, crops, panels) e marcas (com PROVENANCE.md)
src/core/           palco, navegação, sincronização, apresentador, impressão, acesso a dados
src/components/     figura acadêmica, comparador, alternador, métrica, gráfico, vídeo, motivo gaussiano,
                    referências/notas, objetivos (03 e 22), diagramas do Gaussian Splatting
src/slides/         plano (plan.js — fonte única da estrutura e dos tempos), slides 01–06, modelo "pendente"
src/lab/            protótipos A (conceitual), B (técnico), C (impacto)
src/styles/         tokens.css (identidade) e estilos
scripts/            extração, manifestos, testes, PDF, capturas, validação, documentação
documentation/      design-system.md, source-inventory.md, presentation-plan.md, progress.md
```

## Integridade dos dados

- Todo número, configuração, resultado e citação exibidos vêm de `data/*.json`, com página do TCC
  e trecho literal conferido automaticamente contra o PDF. Componentes não reescrevem valores.
- Dados que o TCC declara indeterminados ou parciais estão marcados como tais e não são completados.
- Evidências sem filtros, sem recoloração, sem IA generativa. Cortina (slider) apenas para pares com
  o mesmo enquadramento; os demais, lado a lado.
- O PDF original e o repositório do artefato não foram modificados.
