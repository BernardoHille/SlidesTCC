# Inventário de fontes e materiais

> Gerado por `node scripts/build-inventory-doc.js` a partir de `data/*.json`. Não editar à mão.

## 1. Documento-fonte

- PDF: `TCC - Bernardo de CLC Hille.pdf` (somente leitura; não modificado).
- SHA-256: `daaf1dc376bb31ac6eaf9f53399e0b31794f98cb8a806d9b7bb43281b7509b69`
- Numeração: pdfPage = página física do arquivo PDF (1 = capa); printedPage = número impresso no cabeçalho da página.
- Nenhuma versão anterior do TCC foi usada. Todos os valores numéricos dos manifestos têm página e trecho de verificação conferidos contra o texto do PDF pelos scripts de extração.

## 2. Figuras

- **96 figuras** extraídas (originais em `public/assets/figures/original`, 10.8 MB; versões WebP otimizadas para miniaturas em `optimized/`, 9.4 MB).
- **42 recortes de painéis** em `crops/` (10.3 MB), cada um com procedência e alinhamento: mesmo enquadramento 28 · diferente 12 · aproximado 2.
- Prioridade para a apresentação: alta 35 · média 50 · baixa 11.
- Alinhamento: `matched` = mesmo enquadramento — comparação por cortina (slider) permitida; `approximate` = enquadramento aproximado — lado a lado por padrão; `different` = pontos de vista diferentes — somente lado a lado.
- Método de extração por figura no campo `extraction` (objeto embutido no PDF, composição de vários objetos ou renderização da página na área da figura).

### Por categoria

| Categoria | Figuras |
|---|---|
| Fundamentação museológica | 2, 3, 4, 5, 6 |
| Fundamentação tecnológica | 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18 |
| Exposição física | 19, 50 |
| Método | 20 |
| Captura fotográfica | 21, 22, 51, 52 |
| Preparação dos dados | 23, 24, 25, 53, 54, 55 |
| Algoritmos e estimativas geométricas | 26, 27, 28 |
| Reconstrução | 1, 29, 30, 56, 57, 62 |
| Comparação de treinamentos | 58, 59, 60, 61 |
| Otimização e LOD | 40, 48, 64, 65, 66, 82, 83 |
| Modelagem complementar | 31, 32, 33, 34, 35, 36, 37, 38, 67 |
| Arquitetura web | 39 |
| Interface e navegação | 41, 42, 43, 44, 45, 69, 70, 71, 72, 73, 74, 84 |
| Inspeção dos objetos | 46, 75, 76, 77, 78, 85 |
| Animações | 47, 68, 79, 80, 81, 96 |
| Avaliação documental | 88, 89, 90, 92, 93, 94, 95 |
| Comparações entre realidade e reconstrução | 49, 63, 86, 87, 91 |

### Lista completa

| Nº | Título | p. | Categoria | Px (original) | Painéis / recortes | Usos | Prioridade |
|---|---|---|---|---|---|---|---|
| 1 | Reconstrução da Exposição Didática de Solos da UFPR.por Gaussian Splatting em vista renderizada e em vista por pontos | 17 | Reconstrução | 1386×430 | 2 recortes (mesmo enquadramento) | s05, s11 | alta |
| 2 | Sala expositiva do Museu Nacional de Belas Artes (MNBA) | 23 | Fundamentação museológica | 905×599 | — | s04 | média |
| 3 | Visita guiada com mediação humana no museu histórico e geográfico de poços de caldas | 24 | Fundamentação museológica | 984×609 | — | s04 | média |
| 4 | Exemplo de dispositivos interpretativos | 25 | Fundamentação museológica | 1080×720 | — | s04 | baixa |
| 5 | Exemplo de acervo digital planejado | 26 | Fundamentação museológica | 1092×955 | — | s04, s06 | média |
| 6 | Do cosmos a nós: exposição do Museu do Amanhã | 28 | Fundamentação museológica | 984×655 | — | s04 | baixa |
| 7 | Exemplo de nuvem de pontos gerada por digitalização 3D de um ambiente interno | 30 | Fundamentação tecnológica | 1221×687 | — | s05 | média |
| 8 | Mesa de chá (tea table), de carlo bugatti, c. 1907, digitalizada em modelo tridimensional | 32 | Fundamentação tecnológica | 622×721 | — | s04, s05 | baixa |
| 9 | Digitalização por luz estruturada e malha de uma máscara histórica | 34 | Fundamentação tecnológica | 1230×619 | (a) aquisição com luz estruturada; (b) modelo em malha | s05 | média |
| 10 | Modelo em 3D com a reconstrução digital do fortim de santo antônio | 35 | Fundamentação tecnológica | 581×327 | — | s05 | baixa |
| 11 | Modelo 3D de um fóssil de um protocyon, animal que habitou cavernas no brasil durante o pleistoceno. fóssil pertencente ao museu de ciências naturais da UFPR | 36 | Fundamentação tecnológica | 800×601 | — | s04, s05 | média |
| 12 | Etapas do processo de reconstrução tridimensional por Gaussian Splatting | 39 | Fundamentação tecnológica | 1024×1024 | esquema único com etapas sequenciais | s05, lab-a | alta |
| 13 | Exemplo de um modelo 3D feito em Gaussian Splatting, à esquerda a cena renderizada e à direita sua nuvem de pontos e gaussianas | 40 | Fundamentação tecnológica | 1280×720 | 2 vistas (renderizada; pontos e gaussianas) | s05 | média |
| 14 | Aparência e colisão na reconstrução da cena Roc Spreading Its Wings | 41 | Fundamentação tecnológica | 1230×403 | (a) cena renderizada; (b) colisão sobreposta | s05, s06 | média |
| 15 | Exemplo de navegação híbrida em tour virtual museológico, com menu lateral, pontos de interesse e mapa de orientação | 43 | Fundamentação tecnológica | 1385×732 | — | s06 | média |
| 16 | Exemplo de integração entre Gaussian Splatting e interface informativa em ambiente web | 45 | Fundamentação tecnológica | 1383×779 | — | s06 | alta |
| 17 | Mapa de orientação e indicação de localização no tour virtual da exposição Fruturos Tempos Amazônicos | 46 | Fundamentação tecnológica | 1383×733 | — | s06 | média |
| 18 | Interface de navegação do Topsham Museum Virtual Tour, com camada de informação sobreposta ao espaço tridimensional | 47 | Fundamentação tecnológica | 1385×728 | — | s06 | média |
| 19 | Vistas das áreas de circulação e das bancadas da Exposição Didática de Solos | 49 | Exposição física | 1230×458 | 2 fotografias | s02, s08 | alta |
| 20 | Frentes de desenvolvimento e integração do artefato | 52 | Método | 2529×2006 | diagrama vetorial (renderizado a 400 dpi) | s07, s16 | alta |
| 21 | Imagem fisheye da exposição registrada por uma lente da Insta360 X5 | 54 | Captura fotográfica | 488×488 | — | s09 | alta |
| 22 | Posicionamento da câmera Insta360 X5 em um ponto de captura | 54 | Captura fotográfica | 413×734 | — | s09, s20 | alta |
| 23 | Sequência de preparação dos dados no Spirula Studio | 56 | Preparação dos dados | 1400×667 | diagrama sequencial | s10, a3 | alta |
| 24 | Configuração da câmera e da estimativa geométrica no Spirula Studio | 57 | Preparação dos dados | 802×612 | — | s10, a3 | média |
| 25 | Pré-visualização das imagens fisheye do levantamento | 58 | Preparação dos dados | 1236×462 | — | s09, s10 | média |
| 26 | Demonstração complementar de segmentação com o SAM 3 | 59 | Algoritmos e estimativas geométricas | 1188×475 | (a) fotografia; (b) máscara; (c) sobreposição | s10 | média |
| 27 | Matriz de correspondências e feições em duas imagens fisheye | 60 | Algoritmos e estimativas geométricas | 1191×832 | matriz e par de imagens | s10 | média |
| 28 | Estimativas geométricas a partir de uma fotografia fisheye | 61 | Algoritmos e estimativas geométricas | 1233×437 | (a) fotografia; (b) profundidade relativa; (c) normais | s10 | alta |
| 29 | Exemplo ilustrativo dos controles de treinamento disponíveis no Spirula Studio | 63 | Reconstrução | 641×682 | — | a4 | baixa |
| 30 | Fluxo da reconstrução e da preparação para publicação | 66 | Reconstrução | 1460×935 | diagrama de fluxo | s11, s12 | alta |
| 31 | Referências do roteiro institucional para a Caixa 1 e a maquete da voçoroca | 67 | Modelagem complementar | 1166×439 | (a) Caixa 1 — rocha não alterada; (b) maquete da voçoroca (recortes do roteiro) | s13 | média |
| 32 | Fluxo da modelagem complementar dos objetos expositivos | 68 | Modelagem complementar | 1208×639 | diagrama de fluxo | s13 | alta |
| 33 | Marcação inicial e refinamento dos contornos na bandeja de granito | 68 | Modelagem complementar | 1166×286 | (a) marcação inicial; (b) contornos refinados | s13 | média |
| 34 | Conferência das máscaras de amostras de rochas sedimentares | 69 | Modelagem complementar | 1166×598 | — | s13 | baixa |
| 35 | Da silhueta fotográfica ao modelo da Caixa 1 | 70 | Modelagem complementar | 1180×704 | (a) fotografia com contorno; (b–d) etapas do modelo | s13 | alta |
| 36 | Projeção e mapas de material da rocha da Caixa 1 | 70 | Modelagem complementar | 1216×321 | (a) cobertura da projeção; (b) atlas de cor; (c) normais; (d) oclusão ambiental | s13, a1 | baixa |
| 37 | Ajuste de câmera, retificação e geração de relevo no Horizonte A | 71 | Modelagem complementar | 1166×690 | (a) ajuste sobre o roteiro; (b) fotografia retificada; (c–d) relevo gerado | s13 | média |
| 38 | Ajuste da perspectiva e modelagem do relevo da maquete da voçoroca | 72 | Modelagem complementar | 1161×1215 | perspectiva (a–b) e relevo (a–d), conforme a fonte | s13 | média |
| 39 | Arquitetura do ambiente web interativo | 74 | Arquitetura web | 1202×467 | arquivos publicados na Vercel → navegador (interface React; visualizador PlayCanvas/SuperSplat; inspeção GLB) | s14 | alta |
| 40 | Inicialização e refinamento da representação espacial em Streamed SOG | 75 | Otimização e LOD | 1208×513 | índice espacial → preparação da sala (LOD 3) → entrada liberada → refinamento entre LOD 0–3 | s12 | alta |
| 41 | Colisão voxelizada e conferência da sobreposição no Ciclo do Nitrogênio | 77 | Interface e navegação | 1222×1024 | seção esquemática + capturas na mesma pose | s14 | média |
| 42 | Seleção de um volume orientado e projeção do contorno de destaque | 78 | Interface e navegação | 1194×507 | — | s14 | baixa |
| 43 | Volume de interação e destaque visual do Ciclo do Nitrogênio | 78 | Interface e navegação | 1246×322 | 3 capturas | s14 | média |
| 44 | Contornos da planta e grade caminhável derivada da colisão | 79 | Interface e navegação | 1199×630 | 2 vistas | s14 | média |
| 45 | Percurso calculado da entrada ao módulo Ciclo do Nitrogênio | 80 | Interface e navegação | 1208×645 | 3 vistas | s14 | média |
| 46 | Encadeamento da seleção espacial, da inspeção e do conteúdo educativo | 81 | Inspeção dos objetos | 1194×431 | esquema em 2 partes | s14, s15 | alta |
| 47 | Sincronização da narração, do texto e do clipe no aquário com cobertura vegetal | 82 | Animações | 1222×578 | linha do tempo | s15 | média |
| 48 | Critérios do controle automático de qualidade gráfica | 83 | Otimização e LOD | 1191×694 | fluxograma de decisão (medição, comparação com a meta, ações) | s12 | média |
| 49 | Comparação visual entre a fotografia de referência e a reconstrução | 86 | Comparações entre realidade e reconstrução | 1247×693 | fotografia, captura e ampliações | s17 | média |
| 50 | Setores da Exposição Didática de Solos registrados no levantamento | 93 | Exposição física | 1352×432 | 2 fotografias | s08, s21, s22 | alta |
| 51 | Perda de definição e irregularidades de contorno em um ensaio preliminar com captura automática | 94 | Captura fotográfica | 557×945 | — | s09 | média |
| 52 | Imagens fisheye de uma mesma tomada do levantamento 360° | 95 | Captura fotográfica | 1238×582 | 2 imagens (uma por lente) | s09, s22 | alta |
| 53 | Posições estimadas no alinhamento e pontos da reconstrução esparsa | 96 | Preparação dos dados | 999×522 | — | s10 | alta |
| 54 | Nuvem esparsa e posições estimadas das câmeras | 96 | Preparação dos dados | 1235×586 | — | s10 | média |
| 55 | Nuvem densa intermediária e posições das imagens no Spirula Studio | 97 | Preparação dos dados | 1041×611 | — | s10, s20 | média |
| 56 | Vista comum dos checkpoints de 6.000, 12.000 e 30.000 iterações | 98 | Reconstrução | 1216×255 | (a) 6.000; (b) 12.000; (c) 30.000 iterações — mesma câmera | s11, a4 | média |
| 57 | Quantidades de gaussianas observadas durante o ensaio preliminar | 99 | Reconstrução | 1330×610 | gráfico | s11, a6 | média |
| 58 | Comparação da aparência geral entre três treinamentos e a fotografia de referência | 100 | Comparação de treinamentos | 1508×940 | 4 recortes (mesmo enquadramento) | s11, s22, a5, lab-b | alta |
| 59 | Comparação de um detalhe expositivo nas três reconstruções | 101 | Comparação de treinamentos | 1508×940 | 4 recortes (mesmo enquadramento) | s11, a5, lab-b | alta |
| 60 | Representação dos textos e contornos de um painel nos três treinamentos | 101 | Comparação de treinamentos | 1508×940 | 4 recortes (mesmo enquadramento) | s11, a5, lab-b | alta |
| 61 | Irregularidades localizadas nas reconstruções de 60.000 e 120.000 iterações | 102 | Comparação de treinamentos | 594×622 | 4 recortes (mesmo enquadramento) | s11, a5, lab-b | alta |
| 62 | Modelo de 60.000 iterações durante o tratamento no SuperSplat | 103 | Reconstrução | 1352×767 | captura + ampliação da contagem | s11, s12, s20 | média |
| 63 | Comparação visual aproximada na região da coleção de perfis de solo | 104 | Comparações entre realidade e reconstrução | 1257×405 | 2 recortes (diferente) | s11 | média |
| 64 | Quatro níveis de detalhe na vista geral da exposição | 105 | Otimização e LOD | 1349×821 | 4 recortes (mesmo enquadramento) | s12, a6 | alta |
| 65 | Recorte equivalente da vista geral nos quatro níveis publicados | 106 | Otimização e LOD | 1258×1020 | 4 recortes (mesmo enquadramento) | s12, a6 | alta |
| 66 | Comparação entre estratégias de redução no LOD 3 | 107 | Otimização e LOD | 1352×276 | 2 recortes (mesmo enquadramento) | s12, a7 | média |
| 67 | Registros da modelagem complementar da maquete da voçoroca | 109 | Modelagem complementar | 1352×323 | (a) fotografia do levantamento; (b) sobreposição; (c) renderização | s13 | alta |
| 68 | Estados das animações de deslizamento e inundação | 109 | Animações | 1211×658 | (a–c) encosta em 0, 10 e 24 s; (d–f) plano em 0, 10 e 24 s | s15 | média |
| 69 | Tela inicial da exposição com a visita disponível | 110 | Interface e navegação | 1113×795 | — | s14, s21, s24 | alta |
| 70 | Estados da interface durante a preparação inicial da visita | 111 | Interface e navegação | 1247×776 | (a) preparação em curso; (b) visita liberada | s12, s14 | média |
| 71 | Vista da entrada com minimapa e indicação da primeira etapa guiada | 111 | Interface e navegação | 1138×640 | — | s14, s22 | alta |
| 72 | Mapa expandido e catálogo de módulos | 112 | Interface e navegação | 848×1080 | — | s14 | média |
| 73 | Minimapa e indicação do percurso até o Ciclo do Nitrogênio | 113 | Interface e navegação | 1247×412 | 3 posições × recortes | s14 | média |
| 74 | Adaptação dos controles de visita às dimensões e orientações da tela | 113 | Interface e navegação | 1247×954 | 2 grupos (computador; smartphone) | s14 | média |
| 75 | Destaque da estante e abertura da inspeção de rochas | 114 | Inspeção dos objetos | 1138×1374 | 2 estados | s14, s15, s20 | média |
| 76 | Inspeção da amostra de granito antes e após a manipulação | 115 | Inspeção dos objetos | 1331×842 | 2 estados | s15 | alta |
| 77 | Organização dos conteúdos em quatro módulos de inspeção | 117 | Inspeção dos objetos | 1247×767 | (a) Ciclo do Nitrogênio; (b) Ciclo do Cálcio; (c) Vermicompostagem; (d) Objetos e Artes Feitos com Solo | s15 | média |
| 78 | Inspeção bidimensional das amostras do módulo Solo Ampliado | 118 | Inspeção dos objetos | 1247×964 | 3 capturas | s15 | baixa |
| 79 | Narração, texto e marcadores na maquete do Solo na Paisagem | 119 | Animações | 1281×1331 | capturas com recortes do modelo, painel e legenda | s15 | média |
| 80 | Estados da animação e do texto no aquário com cobertura vegetal | 120 | Animações | 930×768 | (a) 14,95 s; (b) 16,45 s; (c) 36,28 s — modelo e legenda sincronizada | s15 | média |
| 81 | Experimentos com animação em ciclo na inspeção | 120 | Animações | 1257×260 | (a) Solo como Filtro; (b) Impacto da Gota da Chuva; (c) Compactação e Infiltração | s15 | média |
| 82 | Configurações de qualidade gráfica da visita | 121 | Otimização e LOD | 470×190 | — | s12 | baixa |
| 83 | Perfis gráficos no mesmo enquadramento e painel de diagnóstico | 121 | Otimização e LOD | 1191×1068 | perfis + diagnóstico | s12 | média |
| 84 | Chegada ao primeiro módulo e atualização do percurso guiado | 122 | Interface e navegação | 1227×259 | 3 capturas | s14, s24 | média |
| 85 | Manipulação da rocha e mudança de etapa em Formação do Solo | 123 | Inspeção dos objetos | 1209×1415 | 2 estados | s15 | média |
| 86 | Vista frontal do ambiente físico e da reconstrução navegável | 125 | Comparações entre realidade e reconstrução | 1126×1285 | 2 recortes (diferente) | s17, lab-c | alta |
| 87 | Corredor da coleção de perfis no roteiro e na reconstrução | 126 | Comparações entre realidade e reconstrução | 1352×525 | 2 recortes (diferente) | s17, s18, lab-c | alta |
| 88 | Caixa 1 de Formação do Solo no roteiro, no gaussian e na inspeção | 127 | Avaliação documental | 1351×878 | (a) roteiro; (b) reconstrução; (c) inspeção | s13 | alta |
| 89 | Rochas ígneas no roteiro, na estante reconstruída e na inspeção do granito | 128 | Avaliação documental | 1350×861 | (a) roteiro; (b) reconstrução; (c) inspeção | s13, s19 | alta |
| 90 | Detalhes de identificação na prateleira de rochas ígneas | 129 | Avaliação documental | 1352×1069 | 2 recortes (aproximado) | — | alta |
| 91 | Coleção de perfis de solo na documentação institucional e na reconstrução | 130 | Comparações entre realidade e reconstrução | 1269×1454 | 2 recortes (diferente) | s01, s18, s23, lab-c | alta |
| 92 | Legibilidade de título, diagrama e texto no painel sobre textura do solo | 131 | Avaliação documental | 1312×843 | 2 recortes (diferente) | s19 | alta |
| 93 | Caixilhos, malha e exterior no setor dos experimentos | 131 | Avaliação documental | 1351×441 | 2 recortes (diferente) | s19 | média |
| 94 | Maquete da voçoroca na fotografia, no ambiente e na inspeção | 133 | Avaliação documental | 1348×908 | (a) roteiro; (b) reconstrução; (c) inspeção | s13, s19 | média |
| 95 | Aquários de erosão eólica do roteiro e sua disposição na reconstrução | 134 | Avaliação documental | 1352×948 | (a–b) roteiro; (c) reconstrução | s19 | média |
| 96 | Quadros da animação no aquário sem cobertura vegetal | 135 | Animações | 1283×1242 | (a) início da reprodução; (b) durante a reprodução | s15, s19 | baixa |

### Limitações de resolução

As imagens têm a resolução em que estão incorporadas no PDF. Projetadas a 1920 px, figuras com menos de 1000 px de largura ficam ampliadas; recortes de painéis ainda mais.

- Figuras com uso previsto e largura < 1000 px: 2 (905 px), 3 (984 px), 6 (984 px), 8 (622 px), 10 (581 px), 11 (800 px), 21 (488 px), 22 (413 px), 24 (802 px), 29 (641 px), 51 (557 px), 53 (999 px), 61 (594 px), 72 (848 px), 80 (930 px), 82 (470 px).
- Recortes com largura < 800 px: 37 — ex.: 1, 58, 59, 60, 61, 63, 64, 65, 66, 86, 87, 92, 93.
- Nas Figuras 58–60, cada painel tem 745 px; na Figura 61, os quatro detalhes têm cerca de 250 px (exibidos a 1,5×, indicado na legenda).

### Originais em maior resolução a solicitar — material próprio da pesquisa

Figuras de autoria da pesquisa (fonte "elaborado pelo autor", "captura do autor", "da pesquisa"), com uso em slide principal e largura efetiva < 1400 px. Os arquivos originais (capturas, renderizações, diagramas) devem estar no acervo do autor.

| Fig. | Conteúdo | Largura efetiva | Slides |
|---|---|---|---|
| 1 | Vista geral da reconstrução da Exposição Didática de Solos em duas representações lado a lado: a cena renderizada e a mesma vista exibida como pontos. | 686 px por painel | s05, s11 |
| 22 | Câmera Insta360 X5 posicionada em um ponto de captura durante o levantamento. | 413 px | s09, s20 |
| 32 | Diagrama do fluxo da modelagem complementar dos objetos expositivos. | 1208 px | s13 |
| 33 | Marcação inicial e refinamento dos contornos na bandeja de granito sobre fotografia do roteiro. | 1166 px | s13 |
| 34 | Conferência das máscaras das amostras de rochas sedimentares sobre fotografia do roteiro. | 1166 px | s13 |
| 35 | Sequência da silhueta fotográfica ao modelo 3D da Caixa 1. | 1180 px | s13 |
| 36 | Projeção e mapas de material da rocha da Caixa 1, com cor derivada de fotografia do roteiro. | 1216 px | s13 |
| 37 | Ajuste de câmera, retificação e geração de relevo no Horizonte A. | 1166 px | s13 |
| 38 | Ajuste da perspectiva e modelagem do relevo da maquete da voçoroca. | 1161 px | s13 |
| 50 | Fotografias do autor dos setores da Exposição Didática de Solos registrados no levantamento. | 1352 px | s08, s21, s22 |
| 51 | Perda de definição e irregularidades de contorno em um ensaio preliminar com captura automática. | 557 px | s09 |
| 52 | Par de imagens fisheye de uma mesma tomada do levantamento 360°, separadas por lente. | 1238 px | s09, s22 |
| 53 | Vista elaborada pelo autor com as posições estimadas das câmeras e os pontos da reconstrução esparsa. | 999 px | s10 |
| 55 | Nuvem densa intermediária e posições das imagens no Spirula Studio. | 1041 px | s10, s20 |
| 58 | Aparência geral da exposição na fotografia de referência e nas renderizações de 30.000, 60.000 e 120.000 iterações, no mesmo enquadramento. | 745 px por painel | s11, s22 |
| 59 | Detalhe expositivo na fotografia de referência e nas três reconstruções. | 745 px por painel | s11 |
| 60 | Textos e contornos de um painel na fotografia de referência e nas três reconstruções. | 745 px por painel | s11 |
| 61 | Recortes correspondentes com irregularidades localizadas nas reconstruções de 60.000 e 120.000 iterações, em duas regiões. | 250 px por painel | s11 |
| 62 | Modelo de 60.000 iterações durante o tratamento no SuperSplat, com a faixa de contagem de gaussianas ampliada. | 1352 px | s11, s12, s20 |
| 63 | Comparação visual aproximada entre fotografia e renderização da base tratada na região da coleção de perfis de solo. | 620 px por painel | s11 |
| 64 | Vista geral da exposição renderizada nos quatro níveis de detalhe do ensaio de simplificação. | 671 px por painel | s12 |
| 66 | Recortes equivalentes comparando as estratégias de redução no LOD 3. | 671 px por painel | s12 |
| 67 | Registros da modelagem complementar da maquete da voçoroca. | 1352 px | s13 |
| 68 | Estados das animações de deslizamento e de inundação em visualizador de teste. | 1211 px | s15 |
| 69 | Tela inicial da aplicação publicada com a visita disponível. | 1113 px | s14, s21, s24 |
| 75 | Destaque da estante e abertura da inspeção de rochas. | 1138 px | s14, s15, s20 |
| 76 | Inspeção da amostra de granito antes e após a manipulação. | 1331 px | s15 |
| 82 | Painel de configurações de qualidade gráfica da visita. | 470 px | s12 |
| 85 | Manipulação da rocha e mudança de etapa no módulo Formação do Solo. | 1209 px | s15 |
| 86 | Vista frontal do ambiente físico na fotografia institucional e vista da entrada na reconstrução navegável. | 795 px por painel | s17 |
| 87 | Corredor da coleção de perfis na fotografia do roteiro e na reconstrução. | 646 px por painel | s17, s18 |
| 88 | Caixa 1 de Formação do Solo na fotografia do roteiro, no Gaussian Splatting e no modelo de inspeção. | 1351 px | s13 |
| 89 | Rochas ígneas na fotografia do roteiro, na estante reconstruída e na inspeção do granito. | 1350 px | s13, s19 |
| 91 | Coleção de perfis de solo na documentação institucional e em vista oblíqua da reconstrução. | 898 px por painel | s01, s18, s23 |
| 92 | Legibilidade do título, do diagrama e do texto no painel sobre textura do solo, na fotografia e na aplicação. | 510 px por painel | s19 |
| 93 | Caixilhos, malha e exterior no setor dos experimentos, na fotografia e na aplicação. | 669 px por painel | s19 |
| 94 | Maquete da voçoroca na fotografia do roteiro, no ambiente reconstruído e na inspeção. | 1348 px | s13, s19 |
| 95 | Aquários de erosão eólica nas fotografias do roteiro e sua disposição na reconstrução. | 1352 px | s19 |
| 96 | Quadros da animação no aquário sem cobertura vegetal na aplicação publicada. | 1283 px | s15, s19 |

### Figuras de terceiros com baixa resolução

Não substituir por versões não citadas; se necessário, buscar a fonte original indicada na legenda do TCC.

| Fig. | Conteúdo | Largura efetiva | Slides |
|---|---|---|---|
| 2 | Sala expositiva do Museu Nacional de Belas Artes, exemplo de exposição física tradicional. | 905 px | s04 |
| 3 | Visita guiada com mediação humana no Museu Histórico e Geográfico de Poços de Caldas. | 984 px | s04 |
| 4 | Painel interpretativo “Lunar Soil”, exemplo de dispositivo interpretativo em exposição. | 1080 px | s04 |
| 5 | Interface do acervo digital do Museu do Ipiranga, exemplo de acervo digital planejado. | 1092 px | s04, s06 |
| 6 | Exposição “Do Cosmos a Nós”, do Museu do Amanhã. | 984 px | s04 |
| 7 | Nuvem de pontos obtida por digitalização 3D de um ambiente interno. | 1221 px | s05 |
| 8 | Mesa de chá de Carlo Bugatti (c. 1907) digitalizada como modelo tridimensional pelo Cleveland Museum of Art. | 622 px | s04, s05 |
| 9 | Digitalização por luz estruturada de uma máscara histórica e a malha resultante, reunidas para comparar aquisição e modelo. | 1230 px | s05 |
| 10 | Modelo 3D com a reconstrução digital do Fortim de Santo Antônio. | 581 px | s05 |
| 11 | Modelo 3D de fóssil de Protocyon pertencente ao Museu de Ciências Naturais da UFPR. | 800 px | s04, s05 |
| 12 | Esquema das etapas da reconstrução tridimensional por Gaussian Splatting, adaptado de CoVince com tradução do autor. | 1024 px | s05 |
| 13 | Modelo em Gaussian Splatting de terceiros: cena renderizada à esquerda e nuvem de pontos e gaussianas à direita. | 1280 px | s05 |
| 14 | Cena “Roc Spreading Its Wings” no SuperSplat: aparência da reconstrução e sua representação de colisão. | 1230 px | s05, s06 |
| 15 | Tour virtual do Smithsonian National Museum of Natural History com menu lateral, pontos de interesse e mapa de orientação (navegação híbrida). | 1385 px | s06 |
| 16 | Aplicação web “3D Gaussian Splat Statues” (PlayCanvas) integrando Gaussian Splatting e painel informativo sobre a escultura Narciso. | 1383 px | s06 |
| 17 | Mapa de orientação com indicação de localização no tour virtual da exposição “Fruturos — Tempos Amazônicos”, do Museu do Amanhã. | 1383 px | s06 |
| 18 | Topsham Museum Virtual Tour com camada de informação (texto, áudio e BSL) sobreposta ao espaço tridimensional. | 1385 px | s06 |
| 19 | Duas fotografias institucionais das áreas de circulação e das bancadas da Exposição Didática de Solos (Silva et al., 2026, p. 9). | 1230 px | s02, s08 |
| 21 | Imagem fisheye de uma das lentes da Insta360 X5, separada por lente no Spirula Studio. | 488 px | s09 |
| 24 | Captura da interface do Spirula Studio com a configuração da câmera e da estimativa geométrica. | 802 px | s10 |
| 25 | Pré-visualização das imagens fisheye do levantamento no Spirula Studio. | 1236 px | s09, s10 |
| 26 | Demonstração complementar de segmentação com o SAM 3 sobre uma fotografia do levantamento (fotografia, máscara e sobreposição). Não representa o processamento final, no qual a geração de máscaras ficou desativada. | 1188 px | s10 |
| 27 | Matriz de correspondências e feições detectadas em duas imagens fisheye no Spirula Studio. | 1191 px | s10 |
| 28 | Fotografia fisheye e as estimativas da mesma vista: profundidade relativa e normais. | 1233 px | s10 |
| 31 | Páginas do roteiro institucional usadas como referência para a Caixa 1 e para a maquete da voçoroca (fotografias de Daniel Treml de Lima). | 1166 px | s13 |
| 39 | Esquema da arquitetura do ambiente web interativo. | 1202 px | s14 |
| 40 | Esquema da inicialização e do refinamento progressivo da representação espacial em Streamed SOG. | 1208 px | s12 |
| 41 | Colisão voxelizada (seção com cápsula esquemática) e conferência da sobreposição com a reconstrução no Ciclo do Nitrogênio. | 1222 px | s14 |
| 42 | Esquema da seleção de um volume orientado e da projeção do contorno de destaque. | 1194 px | s14 |
| 43 | Volume de interação e contorno amarelo de destaque no Ciclo do Nitrogênio, na interface de visita e na ferramenta de calibração. | 1246 px | s14 |
| 44 | Contornos da planta e grade caminhável derivada da colisão. | 1199 px | s14 |
| 45 | Percurso calculado da entrada ao módulo Ciclo do Nitrogênio com a grade e o algoritmo de navegação do protótipo. | 1208 px | s14 |
| 46 | Esquema do encadeamento entre seleção espacial, inspeção e conteúdo educativo. | 1194 px | s14, s15 |
| 47 | Visualização da sincronização entre narração, texto e clipe no aquário com cobertura vegetal (módulo Erosão Eólica do Solo). | 1222 px | s15 |
| 48 | Fluxograma dos critérios do controle automático de qualidade gráfica (janela de medição, comparação com a meta e ajustes de orçamento ou resolução). | 1191 px | s12 |
| 49 | Exemplo do procedimento de comparação visual: fotografia de referência e captura da aplicação com marcação e ampliação da região de interesse. | 1247 px | s17 |
| 54 | Nuvem esparsa e posições estimadas das câmeras na interface do Spirula Studio. | 1235 px | s10 |
| 56 | Mesma vista renderizada dos checkpoints preservados de 6.000, 12.000 e 30.000 iterações, com câmera e resolução fixas. | 1216 px | s11 |
| 57 | Gráfico das quantidades de gaussianas observadas durante o ensaio preliminar (valores arredondados). | 1330 px | s11 |
| 65 | Recorte equivalente da vista geral nos quatro níveis publicados (renderizações de 960 × 540 px, redução uniforme). | 445 px por painel | s12 |
| 70 | Estados da interface durante a preparação inicial da visita, em sessão sem cache, com ampliação do indicador. | 1247 px | s12, s14 |
| 71 | Vista da entrada com minimapa e indicação da primeira etapa guiada. | 1138 px | s14, s22 |
| 72 | Mapa expandido e catálogo de módulos na aplicação publicada. | 848 px | s14 |
| 73 | Minimapa e indicação do percurso até o Ciclo do Nitrogênio em três posições, com recortes ampliados. | 1247 px | s14 |
| 74 | Adaptação dos controles da visita às dimensões e orientações da tela (computador e emulação de smartphone). | 1247 px | s14 |
| 77 | Organização dos conteúdos em quatro módulos de inspeção. | 1247 px | s15 |
| 78 | Inspeção bidimensional das amostras do módulo Solo Ampliado. | 1247 px | s15 |
| 79 | Narração, texto e marcadores na maquete do Solo na Paisagem. | 1281 px | s15 |
| 80 | Três instantes da animação e da legenda sincronizada no aquário com cobertura vegetal (Aquário 1). | 930 px | s15 |
| 81 | Experimentos com animação em ciclo na inspeção. | 1257 px | s15 |
| 83 | Perfis gráficos no mesmo enquadramento e painel de diagnóstico (FPS, tick, heap JS). | 1191 px | s12 |
| 84 | Chegada ao primeiro módulo e atualização do percurso guiado durante a demonstração. | 1227 px | s14, s24 |

Ao receber originais, substituir os arquivos mantendo nomes e proporções; rodar `npm run data` e `npm run validate`. Renderizações novas não devem substituir as do TCC sem indicação explícita na legenda.

## 3. Tabelas

| Nº | Título | p. | Linhas |
|---|---|---|---|
| 1 | Indicadores de aquisição e processamento das imagens panorâmicas | 95 | 9 |
| 2 | Duração e contagem das reconstruções de treinamento | 98 | 4 |
| 3 | Reconstruções obtidas no treinamento, no tratamento e na exportação | 104 | 4 |
| 4 | Níveis de detalhe no conjunto Streamed SOG | 105 | 4 |
| 5 | Psnr em relação ao LOD 0 por vista e estratégia | 107 | 6 |
| 6 | Síntese quantitativa da produção para a documentação da exposição | 138 | 22 |
| 7 | Tempos de aquisição, processamento e desenvolvimento do artefato | 140 | 15 |

## 4. Quadros

| Nº | Título | p. | Linhas |
|---|---|---|---|
| 1 | Tipologia das exposições museológicas | 27 | 6 |
| 2 | Fases do fluxo de digitalização 3D | 31 | 3 |
| 3 | Aplicação das atividades da DSRM nesta pesquisa | 48 | 6 |
| 4 | Matriz de requisitos e estratégias do artefato | 51 | 12 |
| 5 | Parâmetros adotados na preparação do conjunto de referência | 57 | 8 |
| 6 | Parâmetros do treinamento selecionado de 60.000 iterações | 62 | 4 |
| 7 | Configurações que diferiram entre os ensaios de treinamento | 64 | 4 |
| 8 | Parâmetros adotados para escala, colisão e planta | 76 | 4 |
| 9 | Adaptação dos conteúdos do módulo erosão eólica do solo | 81 | 3 |
| 10 | Parâmetros dos modos manuais de qualidade gráfica | 82 | 4 |
| 11 | Dimensões e procedimentos da avaliação do artefato | 85 | 4 |
| 12 | Cobertura dos recursos de visita e inspeção | 116 | 6 |
| 13 | Unidades da inspeção documental e evidências | 124 | 8 |
| 14 | Síntese da verificação dos requisitos do artefato | 136 | 12 |
| 15 | Recursos empregados e condições de acesso no estudo | 148 | 9 |
| 16 | Finalidades documentais e recursos complementares | 153 | 5 |
| 17 | Diretrizes para documentar digitalmente outras montagens expositivas | 156 | 8 |

## 5. Dados da pesquisa (`data/research-data.json`)

- **561 itens** em 15 seções: pesquisa (12), exposicao (11), aquisicao (16), preparacao (24), reconstrucao (21), otimizacao (17), artefato (21), avaliacao (12), discussao (17), consideracoes (18), fundamentacao (40), metodo (42), resultados (157), interpretacao (109), conclusao (44).
- Status: documentado 556 · parcial 3 · indeterminado 2. Legenda: `documentado` = valor registrado no TCC; `indeterminado` = o TCC declara que o dado não foi determinado ou registrado; `parcial` = registro incompleto ou condicionado; `disponivel-nao-usado` = recurso disponível no software, não aplicado no processamento de referência.
- Cada item guarda página física e impressa, elemento de origem (texto, tabela, quadro) e trechos literais conferidos contra o PDF; o script falha se algum trecho não for encontrado.

### Itens não plenamente documentados

| Item | Valor registrado | Status | p. | Observação |
|---|---|---|---|---|
| preparacao.sam3 | Ensaiado durante a preparação. No alinhamento de referência, a geração automática de máscaras estava desativada e a extração e a correspondência foram feitas sem máscaras; a leitura de máscaras preexistentes estava habilitada. A Figura 26 é uma demonstração posterior. | parcial | 97 | Ambiguidade registrada: na p. 91 (§3.6) consta 'No processamento, o SAM 3 apoiou a segmentação', enquanto as p. 59, 97 e 151 indicam geração automática desativada e cobertura de máscaras indeterminada. Usar a formulação restritiva (ensaio, não aplicação comprovada). |
| preparacao.sam3-cobertura | indeterminada | indeterminado | 151 |  |
| reconstrucao.tempos-indeterminados | não determinada no registro | indeterminado | 98 | A Tabela 2 registra duração apenas para o ensaio preliminar de 30.000 iterações. |
| reconstrucao.8fps | aproximadamente 8 FPS em uma visualização durante o desenvolvimento; condições completas não registradas | parcial | 102 |  |
| avaliacao.wcag | a inspeção não abrangeu uma auditoria de conformidade com as WCAG 2.2 | parcial | 87 |  |

## 6. Referências

- **122 referências** extraídas da lista do TCC (`data/references.json`), com chave, citação curta, texto ABNT integral, DOI/URL quando presentes e página.
- Texto integral conforme o PDF. `authorsShort` e `key` são derivados automaticamente para uso interno.

## 7. Marcas

Ver `public/assets/logos/PROVENANCE.md`. Resumo:

- **UFPR** — `ufpr.png`, 300 × 195 px, extraída sem reamostragem do PDF institucional do Roteiro da Exposição Didática de Solos 2026 (Programa Solo na Escola/UFPR). Exibida sem modificação, sobre faixa clara. Limitação: em telas acima de ~1,7× a escala do palco a marca é ampliada; para uso maior, obter o vetor oficial no manual de identidade da UFPR.
- **Programa Solo na Escola** — `solo-na-escola.png`, 950 × 504 px, do repositório do artefato (a mesma marca da tela inicial da aplicação, Figura 69). Copiada sem alteração.

## 8. Fontes tipográficas

- **Geist** (variável, latin + latin-ext) e **Newsreader** (variável, normal e itálico, latin + latin-ext), pacotes `@fontsource-variable`, licença SIL Open Font License 1.1 (textos em `src/assets/fonts/LICENSE-*.txt`). Incorporadas ao build; nenhum serviço externo.

## 9. Materiais gerados para a apresentação

- `src/data/splats-cover.json` — motivo decorativo da capa (`scripts/generate-splats.py`, semente fixa); cores amostradas da borda da Figura 91b; desenhado fora da imagem.
- Protótipo A — redesenho esquemático em SVG da Figura 12 (etapas e nomes idênticos aos da figura; ilustrações esquemáticas declaradas como tais).
- Nenhuma imagem de evidência foi gerada, editada ou "melhorada"; recortes são cortes retangulares dos painéis, sem reamostragem.
