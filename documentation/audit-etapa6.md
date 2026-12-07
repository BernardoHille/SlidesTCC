# Auditoria final da apresentação (Etapa 6)

Fonte de verdade: PDF definitivo do TCC (174 páginas). Ponto de partida: commit `bdb3c32`, idêntico ao
publicado no Vercel. Escopo: 24 slides principais (53 estados), material suplementar A1–A11
(33 estados), percurso de contingência C1–C19 e notas do apresentador. As notas ficam fora do
repositório; este relatório descreve as mudanças nelas sem reproduzir o seu conteúdo.

## 1. Resumo executivo

- **Nenhum P0.** Nenhum dado numérico errado, nenhuma imagem trocada, nenhuma afirmação proibida
  pelas linhas vermelhas do briefing (precisão dimensional, superioridade, ganhos de aprendizagem etc.).
- **P1 científicos (3), todos corrigidos:**
  - slide 12 / A6: condições de ensaio de outra medição;
  - slide 20: rótulo da Fig. 75a;
  - slide 23: resposta à pergunta fora dos termos das Considerações finais.
- **P1 gráficos e técnicos (6), corrigidos:**
  - texto de 12–13 px;
  - contraste do token `--fg-faint`;
  - logotipo da capa deformado;
  - página do roteiro comprimida no slide 19;
  - selo "adotada" de 11,9 px;
  - GitHub Pages servindo o código-fonte.
- **P1 gráficos que exigiriam redesenho (4):** ficaram como sugestão (seção 3).
- **P2:** cerca de 40 correções de redação e citação, conferidas uma a uma no PDF; 6 ajustes gráficos simples.
- **Não verificado:**
  - projeção real e som da sala;
  - leitura do QR no local;
  - outros navegadores além do Chromium;
  - duração oral (nenhum ensaio cronometrado foi feito).

## 2. Auditoria científica

Método: quatro auditorias independentes (01–08 + A1; 09–12 + A2–A7; 13–17 + A8, A9, A11;
18–24 + A10 + C1–C19), cada uma conferindo texto, números, figuras, legendas e referências contra as
páginas do PDF. Cada correção foi reconferida no PDF antes de ser aplicada. Os itens de
`data/research-data.json` continuam conferidos automaticamente contra o texto do PDF (561 itens).

| Slide | Informação verificada | Fonte no TCC | Resultado | Correção |
|---|---|---|---|---|
| 12, A6 | Condições do ensaio de transferência (8 s) e caminhada | p. 88 | **P1**: citava as condições da inspeção do LOD (p. 87) e "sem repetição", ressalva que o TCC faz só para a medição em produção (p. 108) | Condições da p. 88 (15 nov. 2026, Windows 11, RTX 3060, Chromium com WebGPU, 60 Hz, cache vazio); novo item verificado `resultados.condicoes-ensaio-local` |
| 20 | Rótulo da Fig. 75a | p. 114, 151 | **P1**: o painel (a) mostra o destaque da estante, não um GLB aberto | "destaque da estante antes da inspeção" |
| 23 | Resposta à pergunta de pesquisa, contribuições, trabalhos futuros | p. 158, 160 | **P1**: resposta parafraseada fora dos termos das Considerações finais | "aplicável à documentação da aparência e da organização espacial visível da montagem"; "alcance foi parcial"; contribuições e futuros alinhados |
| 02 | O que se perde na desmontagem | p. 17–18, 29 | P2 | Texto da p. 29 e citação "(TCC, p. 17–18)" |
| 03, 22 | Objetivo específico c | p. 19 | P2: omitia "qualidade visual" | "por Gaussian Splatting: qualidade visual e uso na web" |
| 05 | SfM; legenda da Fig. 13 | p. 38, 40 | P2 | Sigla expandida; legenda no formato do TCC |
| 06 | Categoria de interação | p. 42 | P2: o termo do TCC é "Interagir" | Corrigido |
| 07 | DSRM | p. 48 | P2 | Sigla expandida |
| 08 | "Visitas" | p. 92 | P2: são modalidades do roteiro | "Modalidades do roteiro" |
| 09, A2 | Páginas citadas | p. 67, 94 | P2 | p. 67 acrescentada |
| 10 | Origem dos indicadores da Tabela 1 | p. 98, 151 | P2: não dizia que são do ensaio preliminar | Nota com p. 98 e p. 151 (posições iniciais da nuvem esparsa) |
| 11 | Teto de gaussianas | Quadro 6, p. 62 | P2 | "teto no treinamento selecionado" |
| 12 | Controlador automático; referência do SOG | p. 65, 83 | P2: sujeito da frase; SplatTransform citado no lugar de PlayCanvas (2025) | Corrigidos (slide e notas) |
| 13 | Papel da Insta360; fluxo da Fig. 32; créditos; classificação dos modelos | p. 67–68, 73, 108, 139; roteiro p. 10, 13 | P2 | Textos alinhados; créditos de Daniel Treml de Lima; "Nenhum modelo pôde ser atribuído com segurança à fotogrametria convencional, e a precisão dimensional não foi aferida" |
| 16 | Fonte padrão e contingência; GLB; durações | p. 108, 139, 140 | P2 | Streamed SOG padrão e SOG único contingência; "Indeterminadas no TCC (não estimadas aqui)" |
| 19 | Recurso complementar do Quadro 16 | p. 153 | P2 | "fotografias de faces ausentes e registro das decisões de modelagem" |
| 21 | Contribuição transferível | p. 154 | P2 | Texto da p. 154 |
| A3 | Versões posteriores do Spirula Studio; título da Tabela 1 | p. 95, 150–151 | P2 | MoGe 3 e mapeador global; título do TCC |
| A4 | Linha "Diferenças" dentro do Quadro 7 | p. 64 | P2: contagem derivada apresentada como parte do quadro | Movida para nota "Contagem desta apresentação" |
| A6 | Ordem das reduções do controlador | p. 137 | P2 | Orçamento sob carga; escala de 60% após retirar a carga |
| A11 | Seção citada; mensagem final entre aspas | p. 73, 84, 91, 152 | P2: seção 3.4 em vez de 3.3.6; "citação" não literal | Seção 3.3.6; mensagem sem aspas, com páginas |
| Referências | URLs de Carion (2026), CoVince e Jawset | Referências | P2: espaços da quebra de linha do PDF | Extração corrigida (só essas 3 entradas mudaram) |
| Notas | Slides 05, 07, 08, 10–13, 16, 17, 19, 20, 23, 24 | várias | Ajustes de redação, página e um erro de capitalização | Locais; roteiro da demonstração refeito (seção 4) |

**Conferidos sem alteração:** 270 tomadas e 540 imagens; 742,8 MB → 45,7 MB (−93,84%);
2.994.965 gaussianas; LOD 0–3; transferências após 8 s; 27 módulos; 113 itens; 109 GLB (32/4/73);
125 faixas; 14 animados; 12 requisitos (10 atendidos e 2 parcialmente); 29 dias como intervalo entre
marcos; 6 h 19 min só para o ensaio preliminar; erro de reprojeção em pixels, não precisão dimensional.

Observação: recalculado a partir dos valores arredondados (742,8 e 45,7 MB), o percentual dá 93,85%.
O slide mantém os 93,84% do TCC (p. 104), calculados sobre os bytes. Pode surgir na arguição.

## 3. Auditoria gráfica

Método:
- medição DOM dos 117 estados a 1920 × 1080: tamanho de texto, contraste, transbordamento,
  sobreposição, deformação e ampliação de imagens;
- inspeção visual das 119 capturas a 1366 × 768;
- capturas a 2560 × 1440.

Corrigido:

| Problema | Correção | Verificação |
|---|---|---|
| 130 textos abaixo de 14 px (mínimo 11,9 px) | Classes de 12 px → 14 px e de 13 px → 15 px (14 px no slide 20, por altura); selo "adotada" → 15 px | 47 restantes abaixo de 14 px: quase todos o rótulo "REFERÊNCIAS" em caixa alta (13,9 px) |
| `--fg-faint` com 3,44:1 sobre o fundo claro (505 casos) | `#626a5f` só no tema claro | Falhas de contraste: 583 → 24 (4,45:1, sobre o fundo areia) |
| `--accent-ink` com 4,43:1 | `#7a6007` no tema claro | Sem falhas |
| Logotipo da capa deformado (80%) | `align-self: flex-start` | Proporção natural |
| Página 60 do roteiro (slide 19) comprimida 5,9% | Altura fixa removida | Proporção natural |
| Slide 09: coluna além da margem de 1800 px | `minmax(0, 1fr)` | Dentro da margem |
| Slide 16: título 24 px abaixo dos demais | Alinhamento ao topo | y = 76, como os outros |
| Slide 17: "A seguir" em amarelo filtrado (≈3,4:1) | Tinta de destaque do tema | Sem falha |
| A10: notas em ordem diferente das colunas | Ordem igualada | Visual |
| A5: "tamanho nativo (1:1)" vale só para 1920 | "1:1 no palco de 1920 × 1080" | Texto |

Regressões:
- nenhuma sobreposição ou transbordamento novo nos 117 estados (comparação com a medição anterior);
- slide 20: o quadro inferior encostou no rótulo de referências com 15 px, resolvido com 14 px;
- revisão visual de todos os estados alterados a 1920.

Sugestões (não implementadas, exigiriam redesenho ou nova composição):
- Fig. 40 (slide 12) com rótulos de 8–9 px;
- faixa do slide 13 (moldura amarela de 1,6:1, contornos de 1 px);
- miniaturas do slide 19 (180 × 100 px);
- figuras pequenas no percurso C1–C19 (mostradas em tamanho nativo, sem ampliação, por regra do projeto).

As três primeiras podem ser ampliadas com clique durante a fala.

Outros P2/P3 registrados:
- deslocamento de até 12 px nos trilhos de abas;
- alturas desiguais no slide 13 e no slide 11 (estado 5);
- traços de 1 px;
- marcadores do slide 14;
- QR de 280 px (legível a cerca de 4 m);
- densidade dos slides 13, 20 e 21.

Os cortes nas Figs. 79, 85 e 96 (C7, C11, C14) estão nas próprias figuras do TCC: os arquivos são
idênticos às imagens embutidas no PDF.

## 4. Auditoria técnica

- **Vercel:** antes das correções, publicação igual ao commit `bdb3c32` (HTML idêntico ao build de um
  clone limpo, exceto quebras de linha). Percurso completo sem erros de console nem respostas 4xx;
  QR, apresentador, demonstração, percurso e índice funcionando; sem notas nem caminhos locais.
  Verificação após o push: seção 6.
- **GitHub Pages:** estava em modo "legacy" e servia o código-fonte (página em branco). Criado o fluxo
  `.github/workflows/pages.yml`, que gera `dist/` num clone limpo, confere a ausência de `private/` e
  publica. Os caminhos relativos funcionam sob `/SlidesTCC/`, conferido com um servidor local nesse
  subcaminho.
- **Offline:** testes em `file://` e no HTML standalone (sem rede); nenhum recurso gráfico essencial
  depende de serviço externo. Só a demonstração ao vivo (slide 24) usa a internet.
- **Apresentador:** novo teste do percurso de arguição (índice → A5 → volta ao 24 → percurso em
  imagens → volta). O cronômetro não zera, o apresentador acompanha e as notas não aparecem na
  janela projetada.
- **Privacidade:** `dist-public/` sem nenhum trecho das notas, sem caminhos locais, sem e-mail, sem
  PDF e sem vídeo. O nome do arquivo do PDF aparece só como metadado das tabelas. O build do
  repositório (Vercel, Pages) não tem acesso a `private/`.
- **Demonstração (notas privadas):** o roteiro de cerca de 4 min foi refeito com base no que o TCC
  documenta da aplicação publicada:
  1. entrada e visita guiada (Figs. 69, 71);
  2. Caixa 1 e Rocha Alterada (Figs. 84, 85);
  3. caminhada com minimapa;
  4. Erosão Eólica (p. 123; Figs. 80, 96), no lugar de Deslizamento e Inundação, cuja Fig. 68 é de um visualizador de teste;
  5. Solo Ampliado (Fig. 78);
  6. retorno à entrada.

  Riscos anotados:
  - ler o rótulo antes de selecionar (Fig. 95c);
  - inteligibilidade do áudio (p. 134);
  - fixar um perfil gráfico manual (p. 107, 137);
  - colisões (p. 126).
- **Contingência:** tecla C (C1–C19), testada nos três alvos. Não há gravação da demonstração; nenhuma
  foi inventada.
- **Testes:** ver seção 6.

## 5. Auditoria temporal

Plano (sem ensaio oral, a duração real não está medida):

| Parte | Slides | Plano | Observação |
|---|---|---|---|
| Introdução e fundamentação | 01–06 | 5 min | 6 slides; o 05 é o mais denso (400 palavras visíveis, 3 estados) |
| Método | 07 | 1 min | |
| Resultados | 08–17 | 10 min | 10–13 com 450–700 palavras visíveis e até 5 estados em 75 s |
| Discussão | 18–21 | 4 min | 20 e 21 com mais de 400 palavras visíveis em 1 min cada |
| Considerações finais | 22–23 | 1 min | 23 tende a pedir cerca de 45 s (planejados 30 s) |
| Demonstração | 24 | 4 min | Módulo opcional (2:50–3:30) pode ser cortado |
| **Total** | | **25 min** | Limite 20–30 min |

Distribuição revisada sugerida, sem alterar o total: Considerações finais 1 min 15 s e demonstração
3 min 45 s (cortando o módulo opcional, se necessário).

Classificação do conteúdo:
- **Essencial (dito):** título-síntese, um número ou figura e a mensagem de cada slide.
- **Complementar (projetado, não lido):**
  - legendas, fontes e rodapés;
  - tabelas dos slides 15, 16, 20 e 21;
  - estados de detalhe dos slides 11 e 13.
- **Suplementar (só se perguntarem):** A1–A11, C1–C19 e os "fatos de apoio" das notas.

Riscos: a densidade dos slides 10–13, 20 e 21 só cabe no tempo se a fala selecionar um ou dois pontos
por slide. As notas são material de consulta, não roteiro (837 a 927 palavras nos slides 20 e 21).

## 6. Versionamento, testes e exportações

Commits (push para `main` sem force, `bdb3c32..1146f55`, seguido deste relatório):

| Commit | Finalidade |
|---|---|
| `4601b21` | fix: correções científicas |
| `af2cb7b` | fix: legibilidade e layout |
| `9e19c32` | ci: GitHub Pages a partir de build limpo |
| `1146f55` | test: percurso da arguição no apresentador; capturas a 2560 |

Testes:
- **Suíte completa:** 300/300 verificações nos alvos `file://`, preview e standalone, mais as
  verificações do build público.
- **Medição gráfica:** 117 estados sem erros de página.

Publicação (verificada em 7 dez. 2026, commit `1146f55`):
- **Vercel** (https://slides-tcc-nine.vercel.app/) e **GitHub Pages**
  (https://bernardohille.github.io/SlidesTCC/) servem HTML idêntico ao build de um clone limpo do
  mesmo commit (SHA-256 igual).
- **Varredura das duas URLs:** 105 estados, nenhuma imagem quebrada, fontes locais, QR e link da
  demonstração corretos, nenhuma resposta 4xx/5xx, nenhum host externo, sem erros de console. O
  apresentador informa que as notas não fazem parte da versão publicada.
- **GitHub Pages:** a fonte foi mudada para "GitHub Actions". O último build legado, disparado antes
  da mudança, sobrescreveu o primeiro deploy; o workflow foi executado de novo e a publicação conferida.

Exportações locais (não versionadas):
- **PDF principal:** `apresentacao.pdf`, 37 páginas, 17,3 MB. Estados exclusivos em páginas
  próprias: 05 (p. 5–7), 09–15 e 17–19 (duas páginas cada), 23 (p. 35–36).
- **PDF suplementar:** `apendice.pdf`, 33 páginas, 6,2 MB.
- Sem travessão e sem trechos das notas nos dois PDFs.
- **Builds:** `dist/` (com notas, uso local), `dist-public/` (sem notas) e o HTML standalone.
- **Capturas:** 357 (119 estados a 1920, 1366 e 2560).

## 7. Pendências para a Etapa 7

- Ensaio oral cronometrado completo; ajustar a fala dos slides 10–13, 20, 21 e 23.
- Roteiro de fala (não desenvolvido nesta etapa).
- Ensaio da demonstração com o novo percurso, perfil gráfico fixo e teste de som no local.
- Teste no projetor da sala: legibilidade do texto de 14–15 px, leitura do QR, saída de áudio.
- Perguntas prováveis:
  - por que Gaussian Splatting e não fotogrametria;
  - fotorrealismo × precisão dimensional;
  - 93,84% × 93,85%;
  - por que esta exposição, que não é temporária;
  - papel da IA e responsabilidade do pesquisador;
  - 10 + 2 requisitos;
  - reprodutibilidade e custos;
  - WCAG não auditada;
  - preservação dos formatos;
  - licenças das imagens do roteiro.
- Os nomes da banca não constam no PDF e não foram incluídos.
