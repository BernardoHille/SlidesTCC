# Plano da apresentação

> Gerado por `node scripts/build-plan-doc.js` a partir de `src/slides/plan.js`. Não editar à mão.

## Apresentação definitiva de defesa (padrão)

Endereço padrão (`/#slide-01`; também `?version=definitiva`). Revisão de 7 dez. 2026, depois do ensaio que passou de 30 minutos com a versão consolidada: 16 slides, um arquivo por slide em `src/definitive/` (gNN), com 9 min 45 s de exposição oral e 3 min de demonstração. Eram 14: a pedido do autor, a exposição-caso e a aquisição (06 e 07) e a preparação no Spirula Studio (08 e 09) foram divididas em dois slides cada, sem aumentar o tempo. Pontos de controle do tempo acumulado: 2:30 (fim do 05), 5:20 (fim do 10), 7:45 (fim do 13), 9:45 (fim do 15) e 12:45 (fim do 16). Tempos planejados, a validar em ensaio cronometrado. Origem: slide da versão consolidada (kNN) ou conteúdo que estava fora da sequência (pN). Meta: **15 min** (máximo 30 min). Soma planejada dos 16 slides: **12 min 45 s**, incluindo a demonstração de 3 min 00 s no slide 16. Um estado por slide: do 01 ao 16 em 15 avanços.

| Slide | Origem (consolidada) | Título | Tema | Tempo | Acumulado |
|---|---|---|---|---|---|
| 01 | k01 | Capa | escuro | 10 s | 0:10 |
| 02 | k02 + k04 | Problematização | escuro | 30 s | 0:40 |
| 03 | k03 | Pergunta de pesquisa e objetivos | claro | 30 s | 1:10 |
| 04 | k05 | Digitalização 3D e Gaussian Splatting | claro | 45 s | 1:55 |
| 05 | k07 | Design Science Research | terra | 35 s | 2:30 |
| 06 | k08 | Exposição Didática de Solos | escuro | 20 s | 2:50 |
| 07 | k09 | Aquisição das imagens | escuro | 25 s | 3:15 |
| 08 | k10 | Preparação dos dados no Spirula Studio | claro | 35 s | 3:50 |
| 09 | k11 | Preparação dos dados: resultados intermediários | claro | 30 s | 4:20 |
| 10 | k12 | Três treinamentos, a mesma fotografia | claro | 60 s | 5:20 |
| 11 | k13 | Otimização para o navegador | claro | 50 s | 6:10 |
| 12 | k14 | Modelagem complementar | claro | 50 s | 7:00 |
| 13 | k16 | O artefato desenvolvido | escuro | 45 s | 7:45 |
| 14 | k18 | Avaliação do artefato | claro | 60 s | 8:45 |
| 15 | k17 + p5 | Discussão, contribuição e conclusão | escuro | 60 s | 9:45 |
| 16 | p6 | Demonstração e agradecimentos | escuro | 180 s | 12:45 |
| **Total** | | | | **765 s** | **12:45** |

| Parte | Slides | Tempo |
|---|---|---|
| I · Introdução e objetivos | 01, 02, 03 | 1 min 10 s |
| II · Fundamentação teórica | 04 | 45 s |
| III · Método | 05 | 35 s |
| IV · Resultados | 06, 07, 08, 09, 10, 11, 12, 13, 14 | 6 min 15 s |
| V · Discussão | 15 | 1 min 00 s |
| VII · Demonstração | 16 | 3 min 00 s |

- **01 · Capa**: Como na versão consolidada. Evidências: Fig. 91 — Coleção de perfis de solo na documentação institucional e na reconstrução (p. 130); Marcas: UFPR e Programa Solo na Escola.
- **02 · Problematização**: Fotografia, pergunta e o contraste entre o que permanece e o que pode se perder; documentar uma exposição é registrar os objetos e as relações entre eles. Evidências: Fig. 2 — Sala expositiva do Museu Nacional de Belas Artes (MNBA) (p. 23).
- **03 · Pergunta de pesquisa e objetivos**: Pergunta e objetivo geral do TCC; objetivos específicos pelos verbos caracterizar, capturar, reconstruir e otimizar, desenvolver. Evidências: Dado: Pergunta de pesquisa (p. 18); Dado: Objetivo geral (p. 19).
- **04 · Digitalização 3D e Gaussian Splatting**: Tecnologias de digitalização, quatro etapas em rótulos curtos, atributos da gaussiana e a Figura 13 (Innoarea). Evidências: Fig. 12 — Etapas do processo de reconstrução tridimensional por Gaussian Splatting (p. 39); Fig. 13 — Exemplo de um modelo 3D feito em Gaussian Splatting, à esquerda a cena renderizada e à direita sua nuvem de pontos e gaussianas (p. 40).
- **05 · Design Science Research**: Pesquisa aplicada, exploratória e qualitativa; seis atividades da DSRM com o desenvolvimento em destaque. Evidências: Quadro 3 — Aplicação das atividades da DSRM nesta pesquisa (p. 48).
- **06 · Exposição Didática de Solos**: A exposição-caso: fotografias da montagem, cerca de 100 m² e o roteiro institucional. Evidências: Fig. 19 — Vistas das áreas de circulação e das bancadas da Exposição Didática de Solos (p. 49).
- **07 · Aquisição das imagens**: Captura com a Insta360 X5 em duas alturas: 270 tomadas (540 imagens fisheye), ajustes manuais fixos e 211 fotografias complementares. Evidências: Fig. 22 — Posicionamento da câmera Insta360 X5 em um ponto de captura (p. 54); Tabela 6 — Síntese quantitativa da produção para a documentação da exposição (p. 138).
- **08 · Preparação dos dados no Spirula Studio**: As nove etapas do fluxo e o que cada modelo integrado faz (SAM 3, SIFT, RoMa v2, MoGe-2), com imagens reais. Evidências: Fig. 26 — Demonstração complementar de segmentação com o SAM 3 (p. 59); Fig. 27 — Matriz de correspondências e feições em duas imagens fisheye (p. 60); Fig. 28 — Estimativas geométricas a partir de uma fotografia fisheye (p. 61).
- **09 · Preparação dos dados: resultados intermediários**: Nuvem esparsa com as câmeras e nuvem densa intermediária; 540 de 540 imagens, erro de reprojeção e 15,43 milhões de pontos, com as ressalvas essenciais. Evidências: Fig. 54 — Nuvem esparsa e posições estimadas das câmeras (p. 96); Fig. 55 — Nuvem densa intermediária e posições das imagens no Spirula Studio (p. 97); Tabela 1 — Indicadores de aquisição e processamento das imagens panorâmicas (p. 95).
- **10 · Três treinamentos, a mesma fotografia**: Fotografia de referência e 30.000, 60.000 e 120.000 iterações, como no slide 12 da versão consolidada; 60.000 selecionada; os ensaios também diferiram em parâmetros de treinamento. Evidências: Fig. 58 — Comparação da aparência geral entre três treinamentos e a fotografia de referência (p. 100); Fig. 59 — Comparação de um detalhe expositivo nas três reconstruções (p. 101); Fig. 60 — Representação dos textos e contornos de um painel nos três treinamentos (p. 101); Fig. 61 — Irregularidades localizadas nas reconstruções de 60.000 e 120.000 iterações (p. 102); Quadro 7 — Configurações que diferiram entre os ensaios de treinamento (p. 64).
- **11 · Otimização para o navegador**: 742,8 MB → 45,7 MB (93,84% de redução de armazenamento) e quatro níveis de detalhe; armazenamento ≠ carga gráfica. Evidências: Tabela 3 — Reconstruções obtidas no treinamento, no tratamento e na exportação (p. 104); Tabela 4 — Níveis de detalhe no conjunto Streamed SOG (p. 105); Fig. 65 — Recorte equivalente da vista geral nos quatro níveis publicados (p. 106).
- **12 · Modelagem complementar**: Caixa 1 de Formação do Solo em cinco etapas; o Gaussian Splatting localiza o objeto, a modelagem complementar permite examiná-lo. Evidências: Fig. 35 — Da silhueta fotográfica ao modelo da Caixa 1 (p. 70); Fig. 36 — Projeção e mapas de material da rocha da Caixa 1 (p. 70); Fig. 88 — Caixa 1 de Formação do Solo no roteiro, no gaussian e na inspeção (p. 127).
- **13 · O artefato desenvolvido**: Navegação, inspeção e conteúdos em três colunas; 27 módulos, 109 modelos 3D únicos, 14 clipes de animação e 125 faixas narradas. Evidências: Tabela 6 — Síntese quantitativa da produção para a documentação da exposição (p. 138); Fig. 71 — Vista da entrada com minimapa e indicação da primeira etapa guiada (p. 111); Fig. 76 — Inspeção da amostra de granito antes e após a manipulação (p. 115); Fig. 80 — Estados da animação e do texto no aquário com cobertura vegetal (p. 120).
- **14 · Avaliação do artefato**: Oito unidades, 27 módulos, 79 testes e os 12 requisitos (10 atendidos, 2 parcialmente); avaliação pelo pesquisador, sem estudo com visitantes. Evidências: Quadro 13 — Unidades da inspeção documental e evidências (p. 124); Quadro 14 — Síntese da verificação dos requisitos do artefato (p. 136).
- **15 · Discussão, contribuição e conclusão**: Potencialidades e limitações com a Figura 91, resposta à pergunta de pesquisa, contribuição e trabalhos futuros em quatro itens. Evidências: Fig. 91 — Coleção de perfis de solo na documentação institucional e na reconstrução (p. 130); Quadro 17 — Diretrizes para documentar digitalmente outras montagens expositivas (p. 156).
- **16 · Demonstração e agradecimentos**: Demonstração de 3 minutos, QR Code, endereço e agradecimento. Evidências: Fig. 71 — Vista da entrada com minimapa e indicação da primeira etapa guiada (p. 111).

### Material suplementar da apresentação definitiva (A01–A50; tecla A, fora do tempo)

A01–A28 são os mesmos da versão de 15 min (tabela mais abaixo). A29–A50 reúnem os slides completos da versão consolidada que foram simplificados, unidos ou retirados da sequência principal e os conteúdos que já estavam fora dela:

| Slide | Chave | Título | Conteúdo |
|---|---|---|---|
| A29 | k02 | Introdução e problematização | Slide 02 da versão consolidada (18 slides), completo. |
| A30 | k03 | Pergunta de pesquisa e objetivos | Slide 03 da versão consolidada (18 slides), completo. |
| A31 | k04 | Documentar uma exposição | Slide 04 da versão consolidada (18 slides), completo. |
| A32 | k05 | Digitalização 3D e Gaussian Splatting | Slide 05 da versão consolidada (18 slides), completo. |
| A33 | k06 | Uma reconstrução ainda não é um ambiente de consulta | Slide 06 da versão consolidada (18 slides), completo. |
| A34 | k07 | Design Science Research | Slide 07 da versão consolidada (18 slides), completo. |
| A35 | k08 | Exposição Didática de Solos | Slide 08 da versão consolidada (18 slides), completo. |
| A36 | k09 | 270 tomadas 360° em duas passagens | Slide 09 da versão consolidada (18 slides), completo. |
| A37 | k10 | Preparação dos dados no Spirula Studio | Slide 10 da versão consolidada (18 slides), completo. |
| A38 | k11 | Preparação dos dados no Spirula Studio: resultados intermediários | Slide 11 da versão consolidada (18 slides), completo. |
| A39 | k12 | Três treinamentos, a mesma fotografia | Slide 12 da versão consolidada (18 slides), completo. |
| A40 | k13 | Do arquivo de 742,8 MB ao navegador | Slide 13 da versão consolidada (18 slides), completo. |
| A41 | k14 | Modelagem complementar | Slide 14 da versão consolidada (18 slides), completo. |
| A42 | k15 | Condições tecnológicas que viabilizaram o artefato | Slide 15 da versão consolidada (18 slides), completo. |
| A43 | k16 | O artefato desenvolvido | Slide 16 da versão consolidada (18 slides), completo. |
| A44 | k17 | Potencialidades e limitações do Gaussian Splatting | Slide 17 da versão consolidada (18 slides), completo. |
| A45 | k18 | O que a avaliação verificou e o que não verificou | Slide 18 da versão consolidada (18 slides), completo. |
| A46 | p1 | Parâmetros de treinamento no Spirula Studio | Slide 09 da versão de 18 slides. |
| A47 | p2 | O tamanho da produção | Slide 16 da versão completa. |
| A48 | p3 | Generalização e diretrizes da DSR | Slide 16 da versão de 18 slides (A p. 33 e C p. 17 nas respectivas versões). |
| A49 | p4 | Retomada dos objetivos | Slide 22 da versão completa. |
| A50 | p5 | Conclusão e trabalhos futuros | Slide 17 da versão de 18 slides (A p. 35–36 e C p. 18 nas respectivas versões). |

## Versão consolidada (`?version=consolidada`)

Endereço `?version=consolidada#slide-01` (era o padrão até a apresentação definitiva). Seleção dos slides das três versões anteriores, na ordem definida pelo autor, um arquivo por slide em `src/final/` (kNN). Origem: página física do PDF de cada versão (A = `apresentacao-completa.pdf`, B = `apresentacao-defesa-15min.pdf`, C = `apresentacao-defesa-20min.pdf`). Tempos provisórios até o ensaio cronometrado; a demonstração e o fechamento ainda não estão definidos. Meta: **15 min** (máximo 30 min). Soma planejada dos 18 slides: **12 min 50 s**. Um estado por slide: do 01 ao 18 em 17 avanços.

| Slide | Origem (PDF · página) | Título | Tema | Tempo | Acumulado |
|---|---|---|---|---|---|
| 01 | A p. 1 | Capa | escuro | 15 s | 0:15 |
| 02 | A p. 2 | Introdução e problematização | escuro | 45 s | 1:00 |
| 03 | A p. 3 | Pergunta de pesquisa e objetivos | claro | 45 s | 1:45 |
| 04 | A p. 4 | Documentar uma exposição | escuro | 40 s | 2:25 |
| 05 | B p. 5 + A p. 7 | Digitalização 3D e Gaussian Splatting | claro | 45 s | 3:10 |
| 06 | A p. 8 | Uma reconstrução ainda não é um ambiente de consulta | escuro | 40 s | 3:50 |
| 07 | B p. 6 | Design Science Research | terra | 35 s | 4:25 |
| 08 | B p. 7 + A p. 10 | Exposição Didática de Solos | escuro | 35 s | 5:00 |
| 09 | A p. 11 + A p. 12 + B p. 7 | 270 tomadas 360° em duas passagens | claro | 45 s | 5:45 |
| 10 | A p. 13 + B p. 8 | Preparação dos dados no Spirula Studio | claro | 45 s | 6:30 |
| 11 | A p. 14 + B p. 8 | Preparação dos dados no Spirula Studio: resultados intermediários | claro | 40 s | 7:10 |
| 12 | A p. 15 + A p. 16 + B p. 10 | Três treinamentos, a mesma fotografia | claro | 50 s | 8:00 |
| 13 | A p. 17 + A p. 18 + B p. 11 | Do arquivo de 742,8 MB ao navegador | claro | 45 s | 8:45 |
| 14 | A p. 19 + A p. 20 + B p. 12 | Modelagem complementar | claro | 40 s | 9:25 |
| 15 | A p. 32 | Condições tecnológicas que viabilizaram o artefato | claro | 45 s | 10:10 |
| 16 | A p. 21–24 + B p. 13 | O artefato desenvolvido | escuro | 50 s | 11:00 |
| 17 | C p. 15 | Potencialidades e limitações do Gaussian Splatting | escuro | 60 s | 12:00 |
| 18 | A p. 26 + A p. 27 + B p. 14 | O que a avaliação verificou e o que não verificou | claro | 50 s | 12:50 |
| **Total** | | | | **770 s** | **12:50** |

| Parte | Slides | Tempo |
|---|---|---|
| I · Introdução e objetivos | 01, 02, 03 | 1 min 45 s |
| II · Fundamentação teórica | 04, 05, 06 | 2 min 05 s |
| III · Método | 07 | 35 s |
| IV · Resultados | 08, 09, 10, 11, 12, 13, 14, 15, 16 | 6 min 35 s |
| V · Discussão | 17, 18 | 1 min 50 s |

- **01 · Capa**: Como na versão completa. Evidências: Fig. 91 — Coleção de perfis de solo na documentação institucional e na reconstrução (p. 130); Marcas: UFPR e Programa Solo na Escola.
- **02 · Introdução e problematização**: Como na versão completa (estado final, sem passos). Evidências: Fig. 2 — Sala expositiva do Museu Nacional de Belas Artes (MNBA) (p. 23).
- **03 · Pergunta de pesquisa e objetivos**: Como na versão completa (estado final, sem passos). Evidências: Dado: Pergunta de pesquisa (p. 18); Dado: Objetivo geral (p. 19).
- **04 · Documentar uma exposição**: Como na versão completa (estado final, sem passos). Evidências: Fig. 91 — Coleção de perfis de solo na documentação institucional e na reconstrução (p. 130); Quadro 1 — Tipologia das exposições museológicas (p. 27).
- **05 · Digitalização 3D e Gaussian Splatting**: Composição da versão de 18 slides; o bloco "Aparência fotorrealista ≠ precisão dimensional" dá lugar à Figura 13 (Innoarea). Evidências: Fig. 12 — Etapas do processo de reconstrução tridimensional por Gaussian Splatting (p. 39); Fig. 13 — Exemplo de um modelo 3D feito em Gaussian Splatting, à esquerda a cena renderizada e à direita sua nuvem de pontos e gaussianas (p. 40).
- **06 · Uma reconstrução ainda não é um ambiente de consulta**: Como na versão completa (estado final, sem passos). Evidências: Fig. 15 — Exemplo de navegação híbrida em tour virtual museológico, com menu lateral, pontos de interesse e mapa de orientação (p. 43); Fig. 18 — Interface de navegação do Topsham Museum Virtual Tour, com camada de informação sobreposta ao espaço tridimensional (p. 47); Fig. 16 — Exemplo de integração entre Gaussian Splatting e interface informativa em ambiente web (p. 45).
- **07 · Design Science Research**: Como na versão de 18 slides. Evidências: Quadro 3 — Aplicação das atividades da DSRM nesta pesquisa (p. 48).
- **08 · Exposição Didática de Solos**: A exposição-caso na linguagem da versão de 18 slides: fotografias, cerca de 100 m², 27 módulos e o roteiro institucional. Evidências: Fig. 19 — Vistas das áreas de circulação e das bancadas da Exposição Didática de Solos (p. 49).
- **09 · 270 tomadas 360° em duas passagens**: Equipamento e cobertura da versão completa com os ajustes manuais 1/160 s · ISO 100 · 5200 K. Evidências: Fig. 22 — Posicionamento da câmera Insta360 X5 em um ponto de captura (p. 54); Fig. 53 — Posições estimadas no alinhamento e pontos da reconstrução esparsa (p. 96).
- **10 · Preparação dos dados no Spirula Studio**: Fluxo de etapas e modelos (SAM 3, SIFT, RoMa v2, MoGe-2) com imagens reais. Evidências: Fig. 23 — Sequência de preparação dos dados no Spirula Studio (p. 56); Fig. 26 — Demonstração complementar de segmentação com o SAM 3 (p. 59); Fig. 27 — Matriz de correspondências e feições em duas imagens fisheye (p. 60); Fig. 28 — Estimativas geométricas a partir de uma fotografia fisheye (p. 61).
- **11 · Preparação dos dados no Spirula Studio: resultados intermediários**: Nuvem esparsa e câmeras, nuvem densa e indicadores da execução de referência. Evidências: Fig. 54 — Nuvem esparsa e posições estimadas das câmeras (p. 96); Fig. 55 — Nuvem densa intermediária e posições das imagens no Spirula Studio (p. 97); Tabela 1 — Indicadores de aquisição e processamento das imagens panorâmicas (p. 95).
- **12 · Três treinamentos, a mesma fotografia**: Como na versão de 18 slides, que já reúne as páginas 15 e 16 da versão completa. Evidências: Fig. 58 — Comparação da aparência geral entre três treinamentos e a fotografia de referência (p. 100); Fig. 59 — Comparação de um detalhe expositivo nas três reconstruções (p. 101); Fig. 60 — Representação dos textos e contornos de um painel nos três treinamentos (p. 101); Fig. 61 — Irregularidades localizadas nas reconstruções de 60.000 e 120.000 iterações (p. 102).
- **13 · Do arquivo de 742,8 MB ao navegador**: Composição da versão de 18 slides: PLY × SOG, funções dos recursos e os quatro níveis de detalhe. Evidências: Tabela 3 — Reconstruções obtidas no treinamento, no tratamento e na exportação (p. 104); Tabela 4 — Níveis de detalhe no conjunto Streamed SOG (p. 105); Fig. 64 — Quatro níveis de detalhe na vista geral da exposição (p. 105).
- **14 · Modelagem complementar**: Como na versão de 18 slides, que já reúne as páginas 19 e 20 da versão completa. Evidências: Fig. 35 — Da silhueta fotográfica ao modelo da Caixa 1 (p. 70); Fig. 36 — Projeção e mapas de material da rocha da Caixa 1 (p. 70); Fig. 88 — Caixa 1 de Formação do Solo no roteiro, no gaussian e na inspeção (p. 127).
- **15 · Condições tecnológicas que viabilizaram o artefato**: Como na versão completa. Evidências: Quadro 15 — Recursos empregados e condições de acesso no estudo (p. 148).
- **16 · O artefato desenvolvido**: Três colunas da versão de 18 slides: navegação espacial, inspeção individual, conteúdos e animações; indicadores da produção. Evidências: Tabela 6 — Síntese quantitativa da produção para a documentação da exposição (p. 138); Fig. 71 — Vista da entrada com minimapa e indicação da primeira etapa guiada (p. 111); Fig. 76 — Inspeção da amostra de granito antes e após a manipulação (p. 115); Fig. 80 — Estados da animação e do texto no aquário com cobertura vegetal (p. 120).
- **17 · Potencialidades e limitações do Gaussian Splatting**: Como na versão de 19 slides. Evidências: Fig. 91 — Coleção de perfis de solo na documentação institucional e na reconstrução (p. 130); Fig. 94 — Maquete da voçoroca na fotografia, no ambiente e na inspeção (p. 133); Quadro 16 — Finalidades documentais e recursos complementares (p. 153).
- **18 · O que a avaliação verificou e o que não verificou**: Composição da versão de 18 slides: indicadores, os 12 requisitos e as duas limitações; avaliação pelo pesquisador, sem visitantes. Evidências: Quadro 13 — Unidades da inspeção documental e evidências (p. 124); Quadro 14 — Síntese da verificação dos requisitos do artefato (p. 136).

### Conteúdos a definir da versão consolidada (P1–P6; tecla A, fora da sequência principal)

| Slide | Chave | Reaproveita | Origem | Título | Conteúdo |
|---|---|---|---|---|---|
| P1 | p1 | f09 | B p. 9 | A definir · Parâmetros de treinamento no Spirula Studio | Slide 09 da versão de 18 slides. |
| P2 | p2 | 16 | A p. 25 | A definir · O tamanho da produção | Slide 16 da versão completa. |
| P3 | p3 | f16 | B p. 16 | A definir · Generalização e diretrizes da DSR | Slide 16 da versão de 18 slides (A p. 33 e C p. 17 nas respectivas versões). |
| P4 | p4 | 22 | A p. 34 | A definir · Retomada dos objetivos | Slide 22 da versão completa. |
| P5 | p5 | f17 | B p. 17 | A definir · Conclusão e trabalhos futuros | Slide 17 da versão de 18 slides (A p. 35–36 e C p. 18 nas respectivas versões). |
| P6 | p6 | f18 | B p. 18 | A definir · Demonstração e agradecimentos | Slide de demonstração, com QR Code, endereço e agradecimento. |

## Versão de defesa de 15 min (`?version=15min`)

Endereço `?version=15min#slide-01` (era o padrão até a versão consolidada). Revisão de síntese: 18 slides, 12 min 30 s planejados. Origem: slide da revisão anterior de 19 slides (fNN) ou módulo da versão de 20 min (dNN) em que o slide se baseia. Meta: **15 min** (máximo 30 min). Soma planejada dos 18 slides: **12 min 30 s**, incluindo a demonstração de 1 min 30 s no slide 18. Um estado por slide: do 01 ao 18 em 17 avanços.

| Slide | Origem | Título | Tema | Tempo | Acumulado |
|---|---|---|---|---|---|
| 01 | d01 | Capa | escuro | 15 s | 0:15 |
| 02 | d02 | Problematização | escuro | 30 s | 0:45 |
| 03 | d03 | Pergunta de pesquisa e objetivos | claro | 35 s | 1:20 |
| 04 | f04 | Documentação museológica | escuro | 25 s | 1:45 |
| 05 | d05 | Digitalização 3D e Gaussian Splatting | claro | 40 s | 2:25 |
| 06 | d07 | Design Science Research | terra | 35 s | 3:00 |
| 07 | f07 | Exposição-caso e aquisição | escuro | 45 s | 3:45 |
| 08 | f08 | Preparação dos dados no Spirula Studio | claro | 55 s | 4:40 |
| 09 | f09 | Parâmetros de treinamento no Spirula Studio | escuro | 45 s | 5:25 |
| 10 | f10 | Comparação entre os treinamentos | claro | 50 s | 6:15 |
| 11 | d11 | Otimização, SOG, LOD e publicação | claro | 45 s | 7:00 |
| 12 | d12 | Modelagem complementar | claro | 40 s | 7:40 |
| 13 | f13 | Artefato desenvolvido | escuro | 45 s | 8:25 |
| 14 | d14 | Avaliação do artefato | claro | 50 s | 9:15 |
| 15 | f15 + d16 | Potencialidades e limitações | escuro | 45 s | 10:00 |
| 16 | d17 | Generalização e diretrizes | claro | 30 s | 10:30 |
| 17 | f18 | Conclusão e trabalhos futuros | claro | 30 s | 11:00 |
| 18 | d19 | Demonstração e encerramento | escuro | 90 s | 12:30 |
| **Total** | | | | **750 s** | **12:30** |

| Parte | Slides | Tempo |
|---|---|---|
| I · Introdução e objetivos | 01, 02, 03 | 1 min 20 s |
| II · Fundamentação teórica | 04, 05 | 1 min 05 s |
| III · Método | 06 | 35 s |
| IV · Resultados | 07, 08, 09, 10, 11, 12, 13, 14 | 6 min 15 s |
| V · Discussão | 15, 16 | 1 min 15 s |
| VI · Considerações finais | 17 | 30 s |
| VII · Demonstração | 18 | 1 min 30 s |

- **01 · Capa**: Abertura, como nas demais versões. Evidências: Fig. 91 — Coleção de perfis de solo na documentação institucional e na reconstrução (p. 130); Marcas: UFPR e Programa Solo na Escola.
- **02 · Problematização**: Fotografia e a pergunta "o que permanece de uma exposição depois que ela é desmontada?"; o objeto permanece no acervo, a configuração expositiva pode desaparecer. Evidências: Fig. 2 — Sala expositiva do Museu Nacional de Belas Artes (MNBA) (p. 23).
- **03 · Pergunta de pesquisa e objetivos**: Pergunta e objetivo geral do TCC; objetivos específicos pelos verbos caracterizar, capturar, reconstruir e otimizar, desenvolver. Evidências: Dado: Pergunta de pesquisa (p. 18); Dado: Objetivo geral (p. 19).
- **04 · Documentação museológica**: Fotografia anotada com os cinco elementos da montagem; documentar a exposição é registrar as relações entre espaço, objetos e informações. Evidências: Fig. 91 — Coleção de perfis de solo na documentação institucional e na reconstrução (p. 130); Quadro 1 — Tipologia das exposições museológicas (p. 27).
- **05 · Digitalização 3D e Gaussian Splatting**: Quatro etapas da Figura 12 e atributos da gaussiana; aparência fotorrealista ≠ precisão dimensional. Evidências: Fig. 12 — Etapas do processo de reconstrução tridimensional por Gaussian Splatting (p. 39); Fig. 13 — Exemplo de um modelo 3D feito em Gaussian Splatting, à esquerda a cena renderizada e à direita sua nuvem de pontos e gaussianas (p. 40).
- **06 · Design Science Research**: Seis atividades da DSRM com legendas curtas e Design e desenvolvimento em destaque; construção e avaliação do artefato como meio de investigação. Evidências: Quadro 3 — Aplicação das atividades da DSRM nesta pesquisa (p. 48).
- **07 · Exposição-caso e aquisição**: Fotografias, 100 m², 270 tomadas, 540 fisheye, duas alturas, 1/160 s · ISO 100 · 5200 K e 211 fotografias complementares fora do treinamento. Evidências: Fig. 19 — Vistas das áreas de circulação e das bancadas da Exposição Didática de Solos (p. 49); Fig. 22 — Posicionamento da câmera Insta360 X5 em um ponto de captura (p. 54); Fig. 53 — Posições estimadas no alinhamento e pontos da reconstrução esparsa (p. 96).
- **08 · Preparação dos dados no Spirula Studio**: Etapas do Spirula Studio; capturas ampliadas de alinhamento (Fisheye e SIFT), reconstrução densa (RoMa v2) e estimativa geométrica (MoGe-2); 540/540, 1,162 px e 15,43 milhões de pontos, com as ressalvas essenciais. Evidências: Quadro 5 — Parâmetros adotados na preparação do conjunto de referência (p. 57); Tabela 1 — Indicadores de aquisição e processamento das imagens panorâmicas (p. 95); Fig. 24 — Configuração da câmera e da estimativa geométrica no Spirula Studio (p. 57); Fig. 27 — Matriz de correspondências e feições em duas imagens fisheye (p. 60); Fig. 28 — Estimativas geométricas a partir de uma fotografia fisheye (p. 61); Fig. 55 — Nuvem densa intermediária e posições das imagens no Spirula Studio (p. 97).
- **09 · Parâmetros de treinamento no Spirula Studio**: Recortes ampliados do registro do ensaio de 120.000 iterações (mesma configuração do selecionado, exceto iterações), com legendas breves. Evidências: Quadro 6 — Parâmetros do treinamento selecionado de 60.000 iterações (p. 62); Quadro 7 — Configurações que diferiram entre os ensaios de treinamento (p. 64).
- **10 · Comparação entre os treinamentos**: Fotografia × 30k, 60k e 120k com recortes ampliados; 60k selecionado; ensaios também diferiram em parâmetros. Evidências: Fig. 58 — Comparação da aparência geral entre três treinamentos e a fotografia de referência (p. 100); Fig. 59 — Comparação de um detalhe expositivo nas três reconstruções (p. 101); Fig. 60 — Representação dos textos e contornos de um painel nos três treinamentos (p. 101); Fig. 61 — Irregularidades localizadas nas reconstruções de 60.000 e 120.000 iterações (p. 102).
- **11 · Otimização, SOG, LOD e publicação**: 742,8 MB → 45,7 MB (−93,84%), quatro níveis de detalhe e as funções de SOG, LOD, streaming e controle gráfico; armazenamento ≠ carga gráfica. Evidências: Tabela 3 — Reconstruções obtidas no treinamento, no tratamento e na exportação (p. 104); Tabela 4 — Níveis de detalhe no conjunto Streamed SOG (p. 105); Fig. 65 — Recorte equivalente da vista geral nos quatro níveis publicados (p. 106).
- **12 · Modelagem complementar**: Caixa 1 em cinco etapas com legendas curtas; o Gaussian Splatting localiza o objeto, a modelagem complementar permite examiná-lo. Evidências: Fig. 35 — Da silhueta fotográfica ao modelo da Caixa 1 (p. 70); Fig. 36 — Projeção e mapas de material da rocha da Caixa 1 (p. 70); Fig. 88 — Caixa 1 de Formação do Solo no roteiro, no gaussian e na inspeção (p. 127).
- **13 · Artefato desenvolvido**: Navegação espacial, inspeção individual e conteúdos e animações; 27 módulos, 109 modelos, 14 clipes e 125 faixas. Evidências: Tabela 6 — Síntese quantitativa da produção para a documentação da exposição (p. 138); Fig. 71 — Vista da entrada com minimapa e indicação da primeira etapa guiada (p. 111); Fig. 76 — Inspeção da amostra de granito antes e após a manipulação (p. 115); Fig. 80 — Estados da animação e do texto no aquário com cobertura vegetal (p. 120).
- **14 · Avaliação do artefato**: Oito unidades, 27 módulos, 79 testes e 12 requisitos (10 atendidos, 2 parcialmente); avaliação pelo pesquisador, sem visitantes. Evidências: Quadro 13 — Unidades da inspeção documental e evidências (p. 124); Quadro 14 — Síntese da verificação dos requisitos do artefato (p. 136).
- **15 · Potencialidades e limitações**: Três potencialidades e três limitações; coleção de perfis e maquete da voçoroca; roteiro institucional e condições tecnológicas em síntese. Evidências: Fig. 91 — Coleção de perfis de solo na documentação institucional e na reconstrução (p. 130); Fig. 94 — Maquete da voçoroca na fotografia, no ambiente e na inspeção (p. 133); Quadro 16 — Finalidades documentais e recursos complementares (p. 153).
- **16 · Generalização e diretrizes**: Do caso a uma classe de problemas: as oito diretrizes do Quadro 17 em quatro grupos e três contextos ainda não avaliados. Evidências: Quadro 17 — Diretrizes para documentar digitalmente outras montagens expositivas (p. 156).
- **17 · Conclusão e trabalhos futuros**: Resposta à pesquisa, contribuição e três frentes de trabalhos futuros; conclusões restritas ao caso. Evidências: Dado: Resumo: base fotorrealista e navegável.
- **18 · Demonstração e encerramento**: Demonstração de 1 min 30 s, QR Code, endereço e agradecimento. Evidências: Fig. 71 — Vista da entrada com minimapa e indicação da primeira etapa guiada (p. 111).

### Material suplementar da versão de 15 min (tecla A; fora do tempo)

| Slide | Chave | Reaproveita | Título | Conteúdo |
|---|---|---|---|---|
| A01 | x01 | d06 | Exemplos de ambientes interativos | Antigo slide 06: navegação, camada informativa e Gaussian Splatting na web em exemplos externos citados no TCC. |
| A02 | x02 | a2 | Configurações de captura | Insta360 X5: parâmetros (INSP de 11.904 × 5.952, 72 MP, f/2,0), alturas, espaçamento, exposição manual e o ensaio preliminar em modo automático (Figura 51). |
| A03 | x03 | módulo próprio | Configuração completa da preparação | Quadro 5 integral com as capturas originais da interface na execução de referência. |
| A04 | x04 | módulo próprio | Segmentação e máscaras | SAM 3 em ensaios, demonstração posterior (Figura 26), leitura de máscaras preexistentes e limites dos registros. |
| A05 | x05 | módulo próprio | Correspondências e alinhamento | SIFT, matriz de correspondências, posições das câmeras, nuvem esparsa e indicadores de reprojeção (Tabela 1). |
| A06 | x06 | módulo próprio | Reconstrução densa e mapas geométricos | RoMa v2, MoGe-2, profundidade relativa, normais e nuvem densa intermediária. |
| A07 | x07 | módulo próprio | Configuração completa do treinamento | Quadro 6 integral, registro de configuração do treinamento de 60.000 iterações e a Figura 29 como exemplo ilustrativo. |
| A08 | x24 | módulo próprio | Registro anotado da configuração do treinamento | Slide 09 da revisão anterior: captura completa do ensaio de 120.000 iterações com marcadores, recortes e a função de cada parâmetro. |
| A09 | x08 | a4 | Diferenças entre os ensaios de treinamento | Quadro 6 e Tabela 2 (contagens de gaussianas) · Quadro 7 como matriz: os ensaios não diferem apenas no número de iterações. |
| A10 | x09 | módulo próprio | Evolução das reconstruções | Figuras 56 e 57: estados preservados de execuções distintas, sem formar uma sequência contínua. |
| A11 | x10 | a5 | Comparações detalhadas entre os treinamentos | Figuras 58–61 com recortes em tamanho nativo e detalhe sincronizado. |
| A12 | x11 | módulo próprio | Tratamento no SuperSplat | Figura 62: limpeza, tratamento e preparação para exportação. |
| A13 | x12 | a6 | Otimização e níveis de detalhe | PLY, SOG, Streamed SOG e LOD (Tabelas 3 e 4, Figuras 64 e 65). |
| A14 | x13 | a7 | Redução uniforme e adaptativa (PSNR) | Tabela 5 e Figura 66: limites do indicador e comparação entre reduções. |
| A15 | x14 | módulo próprio | Arquitetura da aplicação web | Figura 39: cena, PlayCanvas, navegação, colisão, modelos complementares, conteúdos e interface. |
| A16 | x15 | módulo próprio | Colisão, interação e navegação guiada | Figuras 41–45: colisão voxelizada, volumes de interação, destaque, grade caminhável, percursos e minimapa. |
| A17 | x16 | módulo próprio | Controle automático da qualidade gráfica | Figura 48, Quadro 10 e Figuras 82–83, sem generalização a todos os equipamentos. |
| A18 | x17 | módulo próprio | Modelagem complementar: outros exemplos | Rochas, amostras, horizontes, maquetes e animações: registro fotográfico × estimativa geométrica. |
| A19 | x25 | módulo próprio | Artefato: componentes e dimensão | Slide 13 da revisão anterior: listas completas dos três componentes e indicadores da Tabela 6 (113 itens, 95 estáticos e 14 animados, 11 clipes com narração, 1 h 15 min 39 s, 29 dias entre marcos). |
| A20 | x18 | a8 | Matriz de requisitos | Os 12 requisitos (Quadro 14) com resultado e evidência; 10 atendidos e 2 parcialmente. |
| A21 | x19 | módulo próprio | Inspeção documental | As oito unidades avaliadas e exemplos das Figuras 86–96. |
| A22 | x20 | a9 | Tempos de produção e processamento | Tabela 7: durações registradas, intervalos, marcos e durações não determinadas. |
| A23 | x26 | módulo próprio | Potencialidades e limitações: detalhamento | Slide 15 da revisão anterior: as seis potencialidades, as sete limitações e o papel do roteiro institucional, com as Figuras 91 e 94. |
| A24 | x27 | d16 | Condições tecnológicas | Antigo slide 16: equipamentos de consumo, ferramentas abertas, modelos de IA e agentes de programação; decisões do pesquisador. |
| A25 | x22 | a11 | Uso da IA e contribuição autoral | Ferramentas no fluxo, cadeia das narrações e responsabilidade do pesquisador. |
| A26 | x21 | a10 | Diretrizes e generalização | Quadro 17 ampliado: as oito diretrizes com a evidência no caso e a aplicação em outra exposição, ainda não validada. |
| A27 | x28 | módulo próprio | Objetivos, evidências e trabalhos futuros | Slide 18 da revisão anterior: atendimento a cada objetivo específico com evidências, resposta integral e os seis trabalhos futuros. |
| A28 | x23 | a1 | Referências | Referências citadas na apresentação, com o texto ABNT do TCC (p. 162–173). |

## Versão de defesa de 20 min (`?version=20min`)

Endereço `?version=20min#slide-01`; preservada na tag `v2.0-defesa-20min`. Meta: **20 min** (máximo 30 min). Soma planejada dos 19 slides: **20 min 00 s**, incluindo a demonstração de 4 min 00 s no slide 19. Um estado por slide: do 01 ao 19 em 18 avanços.

| Slide | Origem (versão completa) | Título | Tema | Tempo | Acumulado |
|---|---|---|---|---|---|
| 01 | 01 | Capa | escuro | 15 s | 0:15 |
| 02 | 02 | Introdução e problematização | escuro | 40 s | 0:55 |
| 03 | 03 | Pergunta de pesquisa e objetivos | claro | 45 s | 1:40 |
| 04 | 04 | Exposições museológicas e documentação | escuro | 30 s | 2:10 |
| 05 | 05 | Digitalização 3D e Gaussian Splatting | claro | 60 s | 3:10 |
| 06 | 06 | Ambientes digitais interativos | escuro | 30 s | 3:40 |
| 07 | 07 | Design Science Research | terra | 45 s | 4:25 |
| 08 | 08 + 09 | Exposição e aquisição | escuro | 70 s | 5:35 |
| 09 | 10 | Preparação dos dados | claro | 65 s | 6:40 |
| 10 | 11 | Reconstrução por Gaussian Splatting | claro | 65 s | 7:45 |
| 11 | 12 | Compactação, LOD e streaming | claro | 70 s | 8:55 |
| 12 | 13 | Modelagem complementar | claro | 70 s | 10:05 |
| 13 | 14 + 15 + 16 | Artefato desenvolvido | escuro | 60 s | 11:05 |
| 14 | 17 | Avaliação do artefato | claro | 65 s | 12:10 |
| 15 | 18 + 19 | Potencialidades e limitações | escuro | 70 s | 13:20 |
| 16 | 20 | Acessibilidade tecnológica e IA | claro | 50 s | 14:10 |
| 17 | 21 | Generalização conforme a DSR | claro | 60 s | 15:10 |
| 18 | 22 + 23 | Objetivos, conclusão e trabalhos futuros | claro | 50 s | 16:00 |
| 19 | 24 | Explore a exposição | escuro | 240 s | 20:00 |
| **Total** | | | | **1200 s** | **20:00** |

| Parte | Slides | Tempo |
|---|---|---|
| I · Introdução e objetivos | 01, 02, 03 | 1 min 40 s |
| II · Fundamentação teórica | 04, 05, 06 | 2 min 00 s |
| III · Método | 07 | 45 s |
| IV · Resultados | 08, 09, 10, 11, 12, 13, 14 | 7 min 45 s |
| V · Discussão | 15, 16, 17 | 3 min 00 s |
| VI · Considerações finais | 18 | 50 s |
| VII · Demonstração | 19 | 4 min 00 s |

- **01 · Capa**: Abertura, como na versão completa. Evidências: Fig. 91 — Coleção de perfis de solo na documentação institucional e na reconstrução (p. 130); Marcas: UFPR e Programa Solo na Escola.
- **02 · Introdução e problematização**: Pergunta "o que permanece de uma exposição depois que ela é desmontada?", fotografia e contraste objeto × configuração. Evidências: Fig. 2 — Sala expositiva do Museu Nacional de Belas Artes (MNBA) (p. 23).
- **03 · Pergunta de pesquisa e objetivos**: Pergunta, objetivo geral e os quatro objetivos específicos em estado único. Evidências: Dado: Pergunta de pesquisa (p. 18); Dado: Objetivo geral (p. 19).
- **04 · Exposições museológicas e documentação**: Fotografia anotada dos perfis de solo (Figura 91a) e registro das relações entre os elementos da montagem. Evidências: Fig. 91 — Coleção de perfis de solo na documentação institucional e na reconstrução (p. 130); Quadro 1 — Tipologia das exposições museológicas (p. 27).
- **05 · Digitalização 3D e Gaussian Splatting**: Composição única: tecnologias de contexto, as quatro etapas da Figura 12 e esquema da gaussiana; fotorrealismo ≠ precisão dimensional. Evidências: Fig. 12 — Etapas do processo de reconstrução tridimensional por Gaussian Splatting (p. 39); Fig. 13 — Exemplo de um modelo 3D feito em Gaussian Splatting, à esquerda a cena renderizada e à direita sua nuvem de pontos e gaussianas (p. 40).
- **06 · Ambientes digitais interativos**: Uma reconstrução ainda não é um ambiente de consulta: três exemplos externos citados no TCC. Evidências: Fig. 15 — Exemplo de navegação híbrida em tour virtual museológico, com menu lateral, pontos de interesse e mapa de orientação (p. 43); Fig. 18 — Interface de navegação do Topsham Museum Virtual Tour, com camada de informação sobreposta ao espaço tridimensional (p. 47); Fig. 16 — Exemplo de integração entre Gaussian Splatting e interface informativa em ambiente web (p. 45).
- **07 · Design Science Research**: Caracterização e as seis atividades da DSRM, com Design e desenvolvimento em destaque. Evidências: Quadro 3 — Aplicação das atividades da DSRM nesta pesquisa (p. 48).
- **08 · Exposição e aquisição**: Exposição Didática de Solos e aquisição definitiva: 270 tomadas (540 fisheye), duas alturas, ajustes fixos e 211 fotografias de detalhe. Evidências: Fig. 19 — Vistas das áreas de circulação e das bancadas da Exposição Didática de Solos (p. 49); Fig. 22 — Posicionamento da câmera Insta360 X5 em um ponto de captura (p. 54); Fig. 53 — Posições estimadas no alinhamento e pontos da reconstrução esparsa (p. 96).
- **09 · Preparação dos dados**: Spirula Studio e modelos integrados; imagens dos produtos intermediários e indicadores do alinhamento de referência (Tabela 1). Evidências: Fig. 23 — Sequência de preparação dos dados no Spirula Studio (p. 56); Fig. 26 — Demonstração complementar de segmentação com o SAM 3 (p. 59); Fig. 27 — Matriz de correspondências e feições em duas imagens fisheye (p. 60); Fig. 28 — Estimativas geométricas a partir de uma fotografia fisheye (p. 61); Fig. 54 — Nuvem esparsa e posições estimadas das câmeras (p. 96); Fig. 55 — Nuvem densa intermediária e posições das imagens no Spirula Studio (p. 97); Tabela 1 — Indicadores de aquisição e processamento das imagens panorâmicas (p. 95).
- **10 · Reconstrução por Gaussian Splatting**: Fotografia de referência × 30k, 60k e 120k nos enquadramentos originais; 60k selecionado. Evidências: Fig. 58 — Comparação da aparência geral entre três treinamentos e a fotografia de referência (p. 100); Tabela 2 — Duração e contagem das reconstruções de treinamento (p. 98).
- **11 · Compactação, LOD e streaming**: 742,8 MB → 45,7 MB (−93,84%) e níveis de detalhe da Tabela 4 com as imagens reais. Evidências: Tabela 3 — Reconstruções obtidas no treinamento, no tratamento e na exportação (p. 104); Tabela 4 — Níveis de detalhe no conjunto Streamed SOG (p. 105); Fig. 64 — Quatro níveis de detalhe na vista geral da exposição (p. 105).
- **12 · Modelagem complementar**: Caixa 1: da fotografia à inspeção do modelo texturizado. Evidências: Fig. 35 — Da silhueta fotográfica ao modelo da Caixa 1 (p. 70); Fig. 36 — Projeção e mapas de material da rocha da Caixa 1 (p. 70); Fig. 37 — Ajuste de câmera, retificação e geração de relevo no Horizonte A (p. 71); Fig. 67 — Registros da modelagem complementar da maquete da voçoroca (p. 109).
- **13 · Artefato desenvolvido**: Dimensão do artefato (Tabela 6) e capturas reais de navegação, inspeção e conteúdos. Evidências: Tabela 6 — Síntese quantitativa da produção para a documentação da exposição (p. 138); Fig. 71 — Vista da entrada com minimapa e indicação da primeira etapa guiada (p. 111); Fig. 76 — Inspeção da amostra de granito antes e após a manipulação (p. 115); Fig. 80 — Estados da animação e do texto no aquário com cobertura vegetal (p. 120).
- **14 · Avaliação do artefato**: Oito unidades de inspeção, 27 módulos, 79 testes e os 12 requisitos (10 atendidos, 2 parcialmente). Evidências: Quadro 13 — Unidades da inspeção documental e evidências (p. 124); Quadro 14 — Síntese da verificação dos requisitos do artefato (p. 136).
- **15 · Potencialidades e limitações**: O que o Gaussian Splatting documenta e o que precisa ser complementado, com o exemplo integrado da voçoroca. Evidências: Fig. 91 — Coleção de perfis de solo na documentação institucional e na reconstrução (p. 130); Fig. 94 — Maquete da voçoroca na fotografia, no ambiente e na inspeção (p. 133); Quadro 16 — Finalidades documentais e recursos complementares (p. 153).
- **16 · Acessibilidade tecnológica e IA**: Equipamentos de consumo, ferramentas abertas, modelos de IA e agentes de programação. Evidências: Quadro 15 — Recursos empregados e condições de acesso no estudo (p. 148); Fig. 22 — Posicionamento da câmera Insta360 X5 em um ponto de captura (p. 54); Fig. 62 — Modelo de 60.000 iterações durante o tratamento no SuperSplat (p. 103); Fig. 55 — Nuvem densa intermediária e posições das imagens no Spirula Studio (p. 97); Fig. 75 — Destaque da estante e abertura da inspeção de rochas (p. 114).
- **17 · Generalização conforme a DSR**: Caso → oito diretrizes (Quadro 17) → contextos de aplicação propostos, ainda não avaliados. Evidências: Quadro 17 — Diretrizes para documentar digitalmente outras montagens expositivas (p. 156).
- **18 · Objetivos, conclusão e trabalhos futuros**: Objetivos com evidências, resposta à pergunta de pesquisa com limites e trabalhos futuros. Evidências: Dado: Resumo: base fotorrealista e navegável.
- **19 · Explore a exposição**: Demonstração, como na versão completa. Evidências: Fig. 71 — Vista da entrada com minimapa e indicação da primeira etapa guiada (p. 111).

## Versão completa (`?version=complete`)

Preservada sem alterações de conteúdo (tag `v1.0-apresentacao-completa`). Acessível pelo endereço `?version=complete#slide-01` ou pelo índice do material suplementar (tecla A).

Meta: **25 min** (máximo 30 min). Soma planejada dos 24 slides: **25 min 00 s**, incluindo a demonstração de 4 min 00 s no slide 24.

Status: **pronto** = produção definitiva; **prévia** = protótipo do laboratório visual; **pendente** = apenas planejamento (Etapas 2–7). Páginas = numeração impressa do TCC.

### Tempo por parte

| Parte | Slides | Tempo |
|---|---|---|
| I · Introdução e objetivos | 01, 02, 03 | 2 min 00 s |
| II · Fundamentação teórica | 04, 05, 06 | 3 min 00 s |
| III · Método | 07 | 1 min 00 s |
| IV · Resultados | 08, 09, 10, 11, 12, 13, 14, 15, 16, 17 | 10 min 00 s |
| V · Discussão | 18, 19, 20, 21 | 4 min 00 s |
| VI · Considerações finais | 22, 23 | 1 min 00 s |
| VII · Demonstração | 24 | 4 min 00 s |
| **Total** | 24 | **25 min 00 s** |

### Slides principais

#### I · Introdução e objetivos

**01 · Capa** — pronto · tema escuro · 15 s (acumulado 0 s → 15 s)

- Propósito: Abertura: identificação institucional, título integral, autoria e orientação.
- Evidências previstas:
  - Fig. 91 — Coleção de perfis de solo na documentação institucional e na reconstrução (p. 130)
  - Marcas: UFPR e Programa Solo na Escola

**02 · Introdução e problematização** — pronto · tema escuro · 1 min 00 s (acumulado 15 s → 1 min 15 s)

- Propósito: Problema documental: os objetos permanecem no acervo, mas o arranjo da montagem pode deixar de estar disponível; registros dispersos não restituem a organização espacial.
- Evidências previstas:
  - Fig. 2 — Sala expositiva do Museu Nacional de Belas Artes (MNBA) (p. 23)
  - Dado: Exposição como construção intencional (p. 16)
  - Dado: Desmontagem desfaz o arranjo (p. 16)
  - Dado: Peça conservada, arranjo perdido (p. 29)
  - Dado: Registros dispersos insuficientes (p. 18)

**03 · Pergunta de pesquisa e objetivos** — pronto · tema claro · 45 s (acumulado 1 min 15 s → 2 min 00 s)

- Propósito: Pergunta e objetivo geral em redação integral; quatro objetivos específicos como sequência reutilizável (retomada no slide 22).
- Evidências previstas:
  - Dado: Pergunta de pesquisa (p. 18)
  - Dado: Objetivo geral (p. 19)
  - Dado: Objetivo específico (a) (p. 19)
  - Dado: Objetivo específico (b) (p. 19)
  - Dado: Objetivo específico (c) (p. 19)
  - Dado: Objetivo específico (d) (p. 19)

#### II · Fundamentação teórica

**04 · Exposições museológicas e documentação** — pronto · tema escuro · 50 s (acumulado 2 min 00 s → 2 min 50 s)

- Propósito: Exposição como organização espacial e comunicacional: elementos da montagem numa fotografia real e tipologia (Quadro 1) como necessidade de registro.
- Evidências previstas:
  - Fig. 91 — Coleção de perfis de solo na documentação institucional e na reconstrução (p. 130)
  - Quadro 1 — Tipologia das exposições museológicas (p. 27)
  - Dado: Registrar o que foi exposto e a forma (p. 29)
  - Dado: A organização comunica relações (p. 24)
  - Dado: A tipologia orienta a documentação (p. 28)

**05 · Digitalização 3D e Gaussian Splatting** — pronto · tema claro · 1 min 20 s (acumulado 2 min 50 s → 4 min 10 s) · prévia em `lab-a`

- Propósito: Três estados: tecnologias de digitalização 3D (sem ranking), as quatro etapas da Figura 12 e a representação por gaussianas (Figura 13), distinguindo fotorrealismo de precisão geométrica.
- Evidências previstas:
  - Fig. 12 — Etapas do processo de reconstrução tridimensional por Gaussian Splatting (p. 39)
  - Fig. 13 — Exemplo de um modelo 3D feito em Gaussian Splatting, à esquerda a cena renderizada e à direita sua nuvem de pontos e gaussianas (p. 40)
  - Dado: Definição de digitalização 3D (p. 29)
  - Dado: Critérios de escolha próprios (p. 37)
  - Dado: Atributos de cada gaussiana (p. 38)
  - Dado: Renderização e aparência fotorrealista (p. 38)
  - Dado: Ressalva da Figura 13 (p. 39)

**06 · Ambientes digitais interativos** — pronto · tema escuro · 50 s (acumulado 4 min 10 s → 5 min 00 s)

- Propósito: Observar × explorar; exemplos externos de navegação, camada informativa e GS na web (Figuras 15, 18, 16); o modelo como base visual e espacial da interface.
- Evidências previstas:
  - Fig. 15 — Exemplo de navegação híbrida em tour virtual museológico, com menu lateral, pontos de interesse e mapa de orientação (p. 43)
  - Fig. 18 — Interface de navegação do Topsham Museum Virtual Tour, com camada de informação sobreposta ao espaço tridimensional (p. 47)
  - Fig. 16 — Exemplo de integração entre Gaussian Splatting e interface informativa em ambiente web (p. 45)
  - Dado: Interagir (p. 42)
  - Dado: Modelo como base visual e espacial (p. 44)

#### III · Método

**07 · Design Science Research** — pronto · tema terra · 1 min 00 s (acumulado 5 min 00 s → 6 min 00 s)

- Propósito: Pesquisa aplicada, exploratória e qualitativa; DSR/DSRM: seis atividades iterativas (Quadro 3) com Design e desenvolvimento em destaque e seu desdobramento nos Resultados.
- Evidências previstas:
  - Dado: Caracterização metodológica (p. 48)
  - Quadro 3 — Aplicação das atividades da DSRM nesta pesquisa (p. 48)
  - Dado: Artefato como meio de investigação (p. 48)
  - Dado: DSRM em seis atividades iterativas (p. 48)
  - Dado: Apresentação separada (Gregor e Hevner) (p. 48)

#### IV · Resultados

**08 · A exposição selecionada** — pronto · tema escuro · 45 s (acumulado 6 min 00 s → 6 min 45 s)

- Propósito: Exposição Didática de Solos (Programa Solo na Escola/UFPR): cerca de 100 m², 27 módulos; registro espacial × inspeção individual; roteiro institucional (Silva et al., 2026).
- Evidências previstas:
  - Fig. 19 — Vistas das áreas de circulação e das bancadas da Exposição Didática de Solos (p. 49)
  - Dado: Exposição (p. 92)
  - Dado: Área aproximada (p. 92)
  - Dado: Módulos (p. 92)
  - Dado: Necessidade de registro espacial (p. 49)
  - Dado: Necessidade de inspeção individual (p. 49)
  - Dado: Autores do roteiro institucional
  - Capa do roteiro institucional (Silva et al., 2026), CC BY-NC-ND 4.0 — ver public/assets/roteiro/PROVENANCE.md

**09 · Aquisição fotográfica** — pronto · tema claro · 1 min 00 s (acumulado 6 min 45 s → 7 min 45 s)

- Propósito: Dois estados: equipamento, duas passagens e cobertura (270 tomadas → 540 fisheye; 211 fotos do Galaxy S25 fora do treinamento) · ajustes manuais fixos e ensaio preliminar sem par controlado.
- Evidências previstas:
  - Fig. 22 — Posicionamento da câmera Insta360 X5 em um ponto de captura (p. 54)
  - Fig. 53 — Posições estimadas no alinhamento e pontos da reconstrução esparsa (p. 96)
  - Fig. 52 — Imagens fisheye de uma mesma tomada do levantamento 360° (p. 95)
  - Fig. 51 — Perda de definição e irregularidades de contorno em um ensaio preliminar com captura automática (p. 94)
  - Dado: Primeira passagem (p. 53)
  - Dado: Segunda passagem (p. 53)
  - Dado: Tomadas panorâmicas (p. 138)
  - Dado: Imagens fisheye no processamento (p. 53)
  - Dado: Configurações manuais (p. 53)
  - Dado: Comparação entre modos não controlada (p. 94)

**10 · Preparação dos dados** — pronto · tema claro · 1 min 15 s (acumulado 7 min 45 s → 9 min 00 s)

- Propósito: Dois estados: nove etapas da Figura 23 e os modelos integrados (SAM 3 em ensaios, SIFT, RoMa v2, MoGe-2) · nuvem esparsa e densa com os indicadores da Tabela 1 e suas ressalvas.
- Evidências previstas:
  - Fig. 23 — Sequência de preparação dos dados no Spirula Studio (p. 56)
  - Fig. 26 — Demonstração complementar de segmentação com o SAM 3 (p. 59)
  - Fig. 27 — Matriz de correspondências e feições em duas imagens fisheye (p. 60)
  - Fig. 28 — Estimativas geométricas a partir de uma fotografia fisheye (p. 61)
  - Fig. 54 — Nuvem esparsa e posições estimadas das câmeras (p. 96)
  - Fig. 55 — Nuvem densa intermediária e posições das imagens no Spirula Studio (p. 97)
  - Tabela 1 — Indicadores de aquisição e processamento das imagens panorâmicas (p. 95)
  - Dado: Modelos de IA no Spirula Studio (p. 55)
  - Dado: SAM 3 (segmentação) (p. 97) [parcial]
  - Dado: Erro de reprojeção — significado (p. 95)

**11 · Reconstrução por Gaussian Splatting** — pronto · tema claro · 1 min 15 s (acumulado 9 min 00 s → 10 min 15 s) · prévia em `lab-b`

- Propósito: Dois estados: série comparativa fotografia × 30k/60k/120k em três enquadramentos (tamanho nativo; cortina só com enquadramento compatível) · irregularidades da Figura 61 (ampliação de 1,5× declarada) e critério do 60k, com configurações distintas (Quadro 7).
- Evidências previstas:
  - Fig. 58 — Comparação da aparência geral entre três treinamentos e a fotografia de referência (p. 100)
  - Fig. 59 — Comparação de um detalhe expositivo nas três reconstruções (p. 101)
  - Fig. 60 — Representação dos textos e contornos de um painel nos três treinamentos (p. 101)
  - Fig. 61 — Irregularidades localizadas nas reconstruções de 60.000 e 120.000 iterações (p. 102)
  - Quadro 6 — Parâmetros do treinamento selecionado de 60.000 iterações (p. 62)
  - Quadro 7 — Configurações que diferiram entre os ensaios de treinamento (p. 64)
  - Tabela 2 — Duração e contagem das reconstruções de treinamento (p. 98)
  - Tabela 3 — Reconstruções obtidas no treinamento, no tratamento e na exportação (p. 104)
  - Dado: Critérios de escolha da reconstrução de 60.000 (p. 103)
  - Dado: 120.000 — ganhos locais e irregularidades (p. 101)
  - Dado: Irregularidade visual × causa geométrica (p. 102)

**12 · Otimização para publicação web** — pronto · tema claro · 1 min 15 s (acumulado 10 min 15 s → 11 min 30 s)

- Propósito: Dois estados: 742,8 MB → SOG v2 de 45,7 MB (−93,84%) e quatro conceitos (SOG, LOD, Streamed SOG, controle gráfico) · escada de LODs (Tabela 4) com LOD 0 × nível escolhido e transferência após 8 s (ensaio local).
- Evidências previstas:
  - Tabela 3 — Reconstruções obtidas no treinamento, no tratamento e na exportação (p. 104)
  - Tabela 4 — Níveis de detalhe no conjunto Streamed SOG (p. 105)
  - Fig. 64 — Quatro níveis de detalhe na vista geral da exposição (p. 105)
  - Fig. 65 — Recorte equivalente da vista geral nos quatro níveis publicados (p. 106)
  - Fig. 40 — Inicialização e refinamento da representação espacial em Streamed SOG (p. 75)
  - Quadro 10 — Parâmetros dos modos manuais de qualidade gráfica (p. 82)
  - Dado: Redução de armazenamento do SOG (p. 104)
  - Dado: Transferência após 8 s (ensaio local) (p. 107)

**13 · Modelagem complementar dos objetos** — pronto · tema claro · 1 min 15 s (acumulado 11 min 30 s → 12 min 45 s)

- Propósito: Dois estados: por que complementar (Figura 88), fontes, procedimento (síntese da Figura 32) e procedência dos 109 GLB (32/4/73, sem fotogrametria atribuível) · Caixa 1 da fotografia à inspeção, com granito, Horizonte A e voçoroca; RMSE e IoU com ressalvas.
- Evidências previstas:
  - Fig. 32 — Fluxo da modelagem complementar dos objetos expositivos (p. 68)
  - Fig. 33 — Marcação inicial e refinamento dos contornos na bandeja de granito (p. 68)
  - Fig. 35 — Da silhueta fotográfica ao modelo da Caixa 1 (p. 70)
  - Fig. 36 — Projeção e mapas de material da rocha da Caixa 1 (p. 70)
  - Fig. 37 — Ajuste de câmera, retificação e geração de relevo no Horizonte A (p. 71)
  - Fig. 67 — Registros da modelagem complementar da maquete da voçoroca (p. 109)
  - Fig. 88 — Caixa 1 de Formação do Solo no roteiro, no gaussian e na inspeção (p. 127)
  - Dado: Produção dos GLB (p. 139)
  - Dado: Nenhum item por fotogrametria convencional (p. 139)

**14 · Desenvolvimento da experiência web** — pronto · tema escuro · 50 s (acumulado 12 min 45 s → 13 min 35 s)

- Propósito: Dois estados: visita e orientação na Figura 71 (marcadores numerados; controles da Figura 74c em emulação) · destaque, seleção e inspeção (Figuras 75a e 76b); faixa comum com os papéis da arquitetura: PlayCanvas desenha, SuperSplat Viewer exibe, Vercel hospeda.
- Evidências previstas:
  - Fig. 39 — Arquitetura do ambiente web interativo (p. 74)
  - Fig. 71 — Vista da entrada com minimapa e indicação da primeira etapa guiada (p. 111)
  - Fig. 72 — Mapa expandido e catálogo de módulos (p. 112)
  - Fig. 74 — Adaptação dos controles de visita às dimensões e orientações da tela (p. 113)
  - Fig. 75 — Destaque da estante e abertura da inspeção de rochas (p. 114)
  - Fig. 76 — Inspeção da amostra de granito antes e após a manipulação (p. 115)
  - Quadro 10 — Parâmetros dos modos manuais de qualidade gráfica (p. 82)
  - Dado: PlayCanvas — motor gráfico (p. 73)
  - Dado: SuperSplat Viewer — exibição da sala (p. 73)
  - Dado: Vercel — hospedagem (p. 73)

**15 · Conteúdos e animações** — pronto · tema escuro · 50 s (acumulado 13 min 35 s → 14 min 25 s)

- Propósito: Dois estados: Figura 80 ligada ao Quadro 9 e cadeia de autoria (equipe → texto adaptado → voz gravada com o modo de voz do ChatGPT → sincronia) · Figuras 68 e 81 como demonstrações visuais, sem calibração física; sem vídeo local.
- Evidências previstas:
  - Fig. 68 — Estados das animações de deslizamento e inundação (p. 109)
  - Fig. 80 — Estados da animação e do texto no aquário com cobertura vegetal (p. 120)
  - Fig. 81 — Experimentos com animação em ciclo na inspeção (p. 120)
  - Quadro 9 — Adaptação dos conteúdos do módulo erosão eólica do solo (p. 81)
  - Quadro 12 — Cobertura dos recursos de visita e inspeção (p. 116)
  - Dado: Modo de voz do ChatGPT (p. 81)
  - Dado: Conteúdo elaborado pela equipe (p. 152)
  - Dado: Chuva, vento e aquários como demonstrações visuais (p. 73)
  - Dado: Sem calibração da dinâmica (p. 134)

**16 · Dimensão da produção** — pronto · tema claro · 40 s (acumulado 14 min 25 s → 15 min 05 s)

- Propósito: Um estado, composição editorial: Tabela 6 (2,99 mi gaussianas; 27 módulos e 113 itens; 109 GLB com procedência 32/4/73; 125 narrações, 1 h 15 min 39 s; 14 clipes), sem somar categorias · Tabela 7: uma tarde de campo, 29 dias entre marcos (não esforço), linha do tempo e tempos não recuperados sem estimativa.
- Evidências previstas:
  - Tabela 6 — Síntese quantitativa da produção para a documentação da exposição (p. 138)
  - Tabela 7 — Tempos de aquisição, processamento e desenvolvimento do artefato (p. 140)
  - Dado: Cada GLB distinto contado como um modelo (p. 139)
  - Dado: 29 dias entre captura e auditoria (p. 140)
  - Dado: Horas e durações não recuperadas (p. 140)
  - Dado: Da primeira panorâmica à última foto de detalhe (p. 139)

**17 · Avaliação do artefato** — pronto · tema claro · 55 s (acumulado 15 min 05 s → 16 min 00 s)

- Propósito: Dois estados: quatro dimensões (Quadro 11), oito unidades (Quadro 13) e exemplo U8 (Figura 95) com alcance e limite · 12 requisitos em segmentos rotulados (10 atendidos, 2 parciais: 2 e 8; sem porcentagem), 27 módulos e 79 testes (não é avaliação com visitantes), o que não foi demonstrado e transição para a Discussão.
- Evidências previstas:
  - Quadro 11 — Dimensões e procedimentos da avaliação do artefato (p. 85)
  - Quadro 13 — Unidades da inspeção documental e evidências (p. 124)
  - Quadro 14 — Síntese da verificação dos requisitos do artefato (p. 136)
  - Fig. 95 — Aquários de erosão eólica do roteiro e sua disposição na reconstrução (p. 134)
  - Dado: Requisitos verificados
  - Dado: Dez atendidos, dois parcialmente (p. 136)
  - Dado: 79 testes automatizados aprovados (p. 137)
  - Dado: Sem visitantes nem aferições (p. 153)
  - Dado: Fora da avaliação realizada (p. 89)

#### V · Discussão

**18 · Fotorrealismo como valor documental** — pronto · tema escuro · 1 min 00 s (acumulado 16 min 00 s → 17 min 00 s) · prévia em `lab-c`

- Propósito: Dois estados: aparência, Figura 91 lado a lado (pontos de vista diferentes) com detalhe na resolução da figura e a interpretação literal "valor documental" (p. 142) · organização, Figura 87 com marcadores de correspondência e "cada registro responde a uma pergunta" (complementa, não substitui); aparência ≠ aferição.
- Evidências previstas:
  - Fig. 91 — Coleção de perfis de solo na documentação institucional e na reconstrução (p. 130)
  - Fig. 87 — Corredor da coleção de perfis no roteiro e na reconstrução (p. 126)
  - Dado: O que ajuda a reconhecer a montagem (p. 142)
  - Dado: Fotorrealismo com valor documental (p. 142)
  - Dado: Voltar a observar após reorganização (p. 142)
  - Dado: Registros que respondem a perguntas diferentes (p. 143)
  - Dado: Aferir cor ou dimensões (p. 142)

**19 · Limitações e documentação integrada** — pronto · tema claro · 1 min 00 s (acumulado 17 min 00 s → 18 min 00 s)

- Propósito: Dois estados: configuração espacial como base e quatro finalidades do Quadro 16 com evidência na cena × registro complementar (Figuras 92, 89, 95–96, 93) · exemplo integrado da Maquete da Voçoroca (roteiro p. 60 → Figura 94b → 94c) e o roteiro institucional como decisivo, com créditos.
- Evidências previstas:
  - Quadro 16 — Finalidades documentais e recursos complementares (p. 153)
  - Fig. 92 — Legibilidade de título, diagrama e texto no painel sobre textura do solo (p. 131)
  - Fig. 89 — Rochas ígneas no roteiro, na estante reconstruída e na inspeção do granito (p. 128)
  - Fig. 95 — Aquários de erosão eólica do roteiro e sua disposição na reconstrução (p. 134)
  - Fig. 96 — Quadros da animação no aquário sem cobertura vegetal (p. 135)
  - Fig. 93 — Caixilhos, malha e exterior no setor dos experimentos (p. 131)
  - Fig. 94 — Maquete da voçoroca na fotografia, no ambiente e na inspeção (p. 133)
  - Página 60 do roteiro institucional, Maquete da voçoroca (Silva et al., 2026), CC BY-NC-ND 4.0 — ver public/assets/roteiro/PROVENANCE.md
  - Dado: Reconhecer não é recuperar o conteúdo (p. 143)
  - Dado: Cena convincente ainda precisa de etapa própria (p. 147)
  - Dado: Roteiro decisivo para a documentação integrada (p. 146)
  - Dado: Maquete da Voçoroca: marcadores do roteiro (p. 132)

**20 · Acessibilidade tecnológica e evolução da IA** — pronto · tema claro · 1 min 00 s (acumulado 18 min 00 s → 19 min 00 s)

- Propósito: Estado único: quatro dimensões que convergem para o artefato: equipamentos de consumo (Figura 22; ≈ 100 m² sem laser terrestre nem luz estruturada), ferramentas abertas com a condição de acesso de cada recurso (Figura 62; Quadro 15, Vercel como serviço comercial), modelos de IA no Spirula Studio (Figura 55; SAM 3 em ensaios, MoGe-2, RoMa v2) e agentes de programação (Figura 75a; atividades da p. 151) · decisões do pesquisador e reprodução como investigação futura.
- Evidências previstas:
  - Quadro 15 — Recursos empregados e condições de acesso no estudo (p. 148)
  - Fig. 22 — Posicionamento da câmera Insta360 X5 em um ponto de captura (p. 54)
  - Fig. 62 — Modelo de 60.000 iterações durante o tratamento no SuperSplat (p. 103)
  - Fig. 55 — Nuvem densa intermediária e posições das imagens no Spirula Studio (p. 97)
  - Fig. 75 — Destaque da estante e abertura da inspeção de rochas (p. 114)
  - Dado: Equipamentos de consumo para a finalidade estudada (p. 147)
  - Dado: Pilha web, hospedagem e assistência (p. 148)
  - Dado: Modelos de IA no Spirula Studio (p. 55)
  - Dado: Cobertura de máscaras indeterminada (p. 151)
  - Dado: Agentes no ambiente web (p. 151)
  - Dado: O pesquisador definiu; os agentes assistiram (p. 152)
  - Dado: Reprodução e replicação como investigações futuras (p. 149)
  - Dado: Opção concreta para museus universitários (p. 150)

**21 · Generalização conforme a DSR** — pronto · tema claro · 1 min 00 s (acumulado 19 min 00 s → 20 min 00 s)

- Propósito: Diagrama progressivo (PDF: estado completo): problema geral (p. 154) → caso (Figura 50a) e artefato (Figura 69) → oito diretrizes com a formulação exata do Quadro 17 em quatro agrupamentos gráficos → contextos propostos (p. 155), não realizados · níveis de rigor (derivado do caso, transferência proposta, validação futura) e condições de adaptação.
- Evidências previstas:
  - Quadro 17 — Diretrizes para documentar digitalmente outras montagens expositivas (p. 156)
  - Fig. 50 — Setores da Exposição Didática de Solos registrados no levantamento (p. 93)
  - Fig. 69 — Tela inicial da exposição com a visita disponível (p. 110)
  - Dado: Montagens desmontadas, transferidas ou reorganizadas (p. 154)
  - Dado: A contribuição transferível (p. 154)
  - Dado: Exposições temporárias (p. 155)
  - Dado: Diretrizes como decisões a testar (p. 156)
  - Dado: Da que depende a utilidade das diretrizes (p. 156)

#### VI · Considerações finais

**22 · Retomada dos objetivos** — pronto · tema claro · 30 s (acumulado 20 min 00 s → 20 min 30 s)

- Propósito: Estado único: a sequência a–d do slide 03 (mesmos títulos e sínteses) com a evidência de cada objetivo nas Considerações finais (Figuras 50b, 52b, 58c, 71; Quadro 4, 270 tomadas, 60.000 iterações, 27 módulos) · objetivo geral "alcançado" (p. 158) · Quadro 14 como avaliação distinta dos requisitos.
- Evidências previstas:
  - Fig. 50 — Setores da Exposição Didática de Solos registrados no levantamento (p. 93)
  - Fig. 52 — Imagens fisheye de uma mesma tomada do levantamento 360° (p. 95)
  - Fig. 58 — Comparação da aparência geral entre três treinamentos e a fotografia de referência (p. 100)
  - Fig. 71 — Vista da entrada com minimapa e indicação da primeira etapa guiada (p. 111)
  - Dado: Primeiro objetivo (p. 158)
  - Dado: Segundo objetivo (p. 158)
  - Dado: Terceiro objetivo (p. 158)
  - Dado: Quarto objetivo (p. 159)
  - Dado: Objetivo geral alcançado (p. 158)
  - Dado: Quadro 14 nas considerações finais (p. 159)

**23 · Conclusão e trabalhos futuros** — pronto · tema escuro · 30 s (acumulado 20 min 30 s → 21 min 00 s)

- Propósito: Dois estados: pergunta → resposta (Resumo; p. 158) → representação, integração e aplicabilidade → trabalhos futuros com a comparação entre técnicas em destaque (p. 160) · eco da capa (Figura 91b) e a frase final sobre a memória institucional (p. 161), com passagem para a demonstração.
- Evidências previstas:
  - Fig. 91 — Coleção de perfis de solo na documentação institucional e na reconstrução (p. 130)
  - Dado: Pergunta de pesquisa (p. 18)
  - Dado: Resumo: base fotorrealista e navegável
  - Dado: Alcance parcial (p. 158)
  - Dado: A associação ampliou a consulta (p. 158)
  - Dado: Futuro: comparar técnicas (p. 160)
  - Dado: Contribuição à memória institucional (p. 161)

#### VII · Demonstração

**24 · Explore a exposição** — pronto · tema escuro · 4 min 00 s (acumulado 21 min 00 s → 25 min 00 s)

- Propósito: Estado único: eco da capa com a Figura 71 (entrada real da visita no ambiente web) · Exposição Didática de Solos / Ambiente 3D interativo navegável · botão Explorar a exposição (janela separada, sem recarregar a apresentação; tecla E) · QR Code local com a URL escrita · identificação discreta e Obrigado! · roteiro da demonstração e contingência (tecla C) nas notas privadas.
- Evidências previstas:
  - Fig. 71 — Vista da entrada com minimapa e indicação da primeira etapa guiada (p. 111)
  - Dado: Ambiente da demonstração (p. 84)

## Apêndice das versões de 20 min e completa (fora do tempo principal; tecla A)

**A1 · Referências principais** — pronto

- Propósito: Seis estados por eixo temático: as 50 referências citadas na apresentação, com o texto ABNT integral do TCC (p. 162–173); o último estado reúne as fontes das figuras de terceiros.
  - Lista de referências (data/references.json)

**A2 · Configurações da Insta360 X5** — pronto

- Propósito: Dois estados: configuração e cobertura (Figura 22, parâmetros documentados, esquema das duas passagens sem escala) · por que padronizar exposição, ISO e balanço de branco, com o ensaio preliminar em modo automático (Figura 51) como observação de desenvolvimento.
  - Fig. 22 — Posicionamento da câmera Insta360 X5 em um ponto de captura (p. 54)
  - Fig. 51 — Perda de definição e irregularidades de contorno em um ensaio preliminar com captura automática (p. 94)
  - Dado: Formato e dimensões (p. 53)
  - Dado: Configurações manuais (p. 53)
  - Dado: Primeira passagem (p. 53)
  - Dado: Segunda passagem (p. 53)

**A3 · Configurações de preparação dos dados** — pronto

- Propósito: Dois estados: as nove etapas do Spirula Studio e o papel de SIFT, RoMa v2, MoGe-2 e SAM 3 (usado, ensaiado ou apenas disponível) · Quadro 5 integral e Tabela 1; pontos de nuvem não são gaussianas.
  - Quadro 5 — Parâmetros adotados na preparação do conjunto de referência (p. 57)
  - Tabela 1 — Indicadores de aquisição e processamento das imagens panorâmicas (p. 95)

**A4 · Parâmetros dos treinamentos** — pronto

- Propósito: Dois estados: Quadro 6 integral e Tabela 2 ("não determinada" como no TCC) · Quadro 7 como matriz, com as células que diferem marcadas; diferenças não atribuíveis só às iterações.
  - Quadro 6 — Parâmetros do treinamento selecionado de 60.000 iterações (p. 62)
  - Quadro 7 — Configurações que diferiram entre os ensaios de treinamento (p. 64)
  - Tabela 2 — Duração e contagem das reconstruções de treinamento (p. 98)

**A5 · Comparações detalhadas das reconstruções** — pronto

- Propósito: Quatro estados: comparador das Figuras 58–60 em tamanho nativo · detalhe sincronizado nas quatro vistas · Figura 61 sem ampliação · Figuras 56 e 63 (comparação aproximada, sem cortina).
  - Fig. 58 — Comparação da aparência geral entre três treinamentos e a fotografia de referência (p. 100)
  - Fig. 59 — Comparação de um detalhe expositivo nas três reconstruções (p. 101)
  - Fig. 60 — Representação dos textos e contornos de um painel nos três treinamentos (p. 101)
  - Fig. 61 — Irregularidades localizadas nas reconstruções de 60.000 e 120.000 iterações (p. 102)
  - Fig. 56 — Vista comum dos checkpoints de 6.000, 12.000 e 30.000 iterações (p. 98)
  - Fig. 63 — Comparação visual aproximada na região da coleção de perfis de solo (p. 104)

**A6 · Gaussianas por LOD** — pronto

- Propósito: Cinco estados: Tabela 4 e Figura 64 · Figura 65 · organização regional do Streamed SOG · transferência e fluidez (Tabela 3) · funções distintas de compactação, LOD, carregamento progressivo e controle gráfico.
  - Tabela 3 — Reconstruções obtidas no treinamento, no tratamento e na exportação (p. 104)
  - Tabela 4 — Níveis de detalhe no conjunto Streamed SOG (p. 105)
  - Fig. 64 — Quatro níveis de detalhe na vista geral da exposição (p. 105)
  - Fig. 65 — Recorte equivalente da vista geral nos quatro níveis publicados (p. 106)

**A7 · Resultados de PSNR** — pronto

- Propósito: Três estados: definição e limites do indicador · as duas séries dos treinamentos, cada uma com sua referência · Tabela 5 integral com a diferença por linha e Figura 66.
  - Tabela 5 — Psnr em relação ao LOD 0 por vista e estratégia (p. 107)
  - Fig. 66 — Comparação entre estratégias de redução no LOD 3 (p. 107)
  - Dado: PSNR — 68 recortes das fotografias 360° de treinamento (p. 102)
  - Dado: PSNR — 165 enquadramentos de detalhe externos ao treinamento (p. 102)

**A8 · Matriz completa de requisitos** — pronto

- Propósito: Dois estados de seis linhas: os 12 requisitos do Quadro 14 com o resultado e a evidência integrais; 10 atendidos e 2 parcialmente atendidos, sem nota global nem porcentagem.
  - Quadro 14 — Síntese da verificação dos requisitos do artefato (p. 136)

**A9 · Tempos de desenvolvimento** — pronto

- Propósito: Dois estados: linha do tempo de 28 out. a 26 nov. de 2026 com períodos, marcos e durações distinguidos · Tabela 7 integral; horas efetivas não estimadas.
  - Tabela 7 — Tempos de aquisição, processamento e desenvolvimento do artefato (p. 140)

**A10 · Diretrizes da DSR** — pronto

- Propósito: Dois estados de quatro linhas: as oito diretrizes do Quadro 17 com evidência no caso estudado e aplicação em outra exposição, ainda não validada.
  - Quadro 17 — Diretrizes para documentar digitalmente outras montagens expositivas (p. 156)

**A11 · Uso da IA e contribuição autoral** — pronto

- Propósito: Três estados: ferramentas no fluxo e seus limites · cadeia das narrações · assistência e responsabilidade do pesquisador, sem percentuais de contribuição.
  - Dado: Uso de IA e responsabilidade (p. 91)
  - Dado: Geração das narrações (p. 81)
  - Dado: Agentes de programação (p. 83)

## Laboratório visual (tecla L)

**lab-a · Protótipo A · conceitual** — prévia do slide 05

- Prévia de design do futuro slide 05 (Figura 12 redesenhada em SVG).
  - Fig. 12 — Etapas do processo de reconstrução tridimensional por Gaussian Splatting (p. 39)

**lab-b · Protótipo B · técnico** — prévia do slide 11

- Prévia de design do futuro slide 11 (Figuras 58–61, alternância 30k/60k/120k).
  - Fig. 58 — Comparação da aparência geral entre três treinamentos e a fotografia de referência (p. 100)
  - Fig. 59 — Comparação de um detalhe expositivo nas três reconstruções (p. 101)
  - Fig. 60 — Representação dos textos e contornos de um painel nos três treinamentos (p. 101)
  - Fig. 61 — Irregularidades localizadas nas reconstruções de 60.000 e 120.000 iterações (p. 102)

**lab-c · Protótipo C · impacto** — prévia do slide 18

- Prévia de design do futuro slide 18 (Figura 91, lado a lado).
  - Fig. 91 — Coleção de perfis de solo na documentação institucional e na reconstrução (p. 130)
  - Fig. 86 — Vista frontal do ambiente físico e da reconstrução navegável (p. 125)
  - Fig. 87 — Corredor da coleção de perfis no roteiro e na reconstrução (p. 126)
