/**
 * Plano da apresentação — estrutura acordada (24 slides principais + apêndice A1–A11).
 * Fonte única para: navegação, rótulos de seção, tempo estimado, notas do apresentador
 * dos slides pendentes e documentation/presentation-plan.md.
 *
 * `sources` lista evidências planejadas, com identificadores dos manifestos:
 *   fig-NNN (data/figures.json), tabela-NN (data/tables.json), quadro-NN (data/frames.json),
 *   rd:secao.item (data/research-data.json).
 * Nenhum texto definitivo de slide é escrito aqui para os pendentes: apenas propósito e fontes.
 */

export const PARTS = {
  I: 'Introdução e objetivos',
  II: 'Fundamentação teórica',
  III: 'Método',
  IV: 'Resultados',
  V: 'Discussão',
  VI: 'Considerações finais',
  VII: 'Demonstração',
  AP: 'Apêndice',
  LAB: 'Laboratório visual',
};

// versão completa (24 slides, ?version=complete): meta de 25 min; versão de defesa (19 slides): 20 min
export const TARGET_MIN = 25;
export const DEFENSE_TARGET_MIN = 20;
export const SHORT_TARGET_MIN = 15;
export const MAX_MIN = 30;

const S = (key, title, part, theme, duration, purpose, sources, extra = {}) => ({
  key,
  title,
  part,
  theme,
  duration,
  purpose,
  sources,
  status: 'pending',
  ...extra,
});

export const MAIN = [
  S('01', 'Capa', 'I', 'dark', 15, 'Abertura: identificação institucional, título integral, autoria e orientação.', ['fig-091', 'logos'], { status: 'final' }),
  S('02', 'Introdução e problematização', 'I', 'dark', 60,
    'Problema documental: os objetos permanecem no acervo, mas o arranjo da montagem pode deixar de estar disponível; registros dispersos não restituem a organização espacial.',
    ['fig-002', 'rd:fundamentacao.exposicao-construcao', 'rd:fundamentacao.desmontagem', 'rd:fundamentacao.peca-conservada', 'rd:fundamentacao.registros-dispersos'], { status: 'final' }),
  S('03', 'Pergunta de pesquisa e objetivos', 'I', 'light', 45,
    'Pergunta e objetivo geral em redação integral; quatro objetivos específicos como sequência reutilizável (retomada no slide 22).',
    ['rd:pesquisa.pergunta', 'rd:pesquisa.objetivo-geral', 'rd:pesquisa.objetivo-a', 'rd:pesquisa.objetivo-b', 'rd:pesquisa.objetivo-c', 'rd:pesquisa.objetivo-d'], { status: 'final' }),
  S('04', 'Exposições museológicas e documentação', 'II', 'dark', 50,
    'Exposição como organização espacial e comunicacional: elementos da montagem numa fotografia real e tipologia (Quadro 1) como necessidade de registro.',
    ['fig-091', 'quadro-01', 'rd:fundamentacao.registrar-forma', 'rd:fundamentacao.organizacao-comunica', 'rd:fundamentacao.tipologia-orienta'], { status: 'final' }),
  S('05', 'Digitalização 3D e Gaussian Splatting', 'II', 'light', 80,
    'Três estados: tecnologias de digitalização 3D (sem ranking), as quatro etapas da Figura 12 e a representação por gaussianas (Figura 13), distinguindo fotorrealismo de precisão geométrica.',
    ['fig-012', 'fig-013', 'rd:fundamentacao.digitalizacao-def', 'rd:fundamentacao.criterios-proprios', 'rd:fundamentacao.atributos', 'rd:fundamentacao.renderizacao', 'rd:fundamentacao.fig13-ressalva'], { status: 'final', lab: 'lab-a' }),
  S('06', 'Ambientes digitais interativos', 'II', 'dark', 50,
    'Observar × explorar; exemplos externos de navegação, camada informativa e GS na web (Figuras 15, 18, 16); o modelo como base visual e espacial da interface.',
    ['fig-015', 'fig-018', 'fig-016', 'rd:fundamentacao.interagir', 'rd:fundamentacao.base-visual'], { status: 'final' }),
  S('07', 'Design Science Research', 'III', 'earth', 60,
    'Pesquisa aplicada, exploratória e qualitativa; DSR/DSRM: seis atividades iterativas (Quadro 3) com Design e desenvolvimento em destaque e seu desdobramento nos Resultados.',
    ['rd:pesquisa.caracterizacao', 'quadro-03', 'rd:metodo.artefato-meio', 'rd:metodo.dsrm-iterativa', 'rd:metodo.gregor-separacao'], { status: 'final' }),
  S('08', 'A exposição selecionada', 'IV', 'dark', 45,
    'Exposição Didática de Solos (Programa Solo na Escola/UFPR): cerca de 100 m², 27 módulos; registro espacial × inspeção individual; roteiro institucional (Silva et al., 2026).',
    ['fig-019', 'rd:exposicao.nome', 'rd:exposicao.area', 'rd:exposicao.modulos', 'rd:metodo.registro-espacial', 'rd:metodo.inspecao-individual', 'rd:exposicao.roteiro-autores', 'roteiro-capa'], { status: 'final' }),
  S('09', 'Aquisição fotográfica', 'IV', 'light', 60,
    'Dois estados: equipamento, duas passagens e cobertura (270 tomadas → 540 fisheye; 211 fotos do Galaxy S25 fora do treinamento) · ajustes manuais fixos e ensaio preliminar sem par controlado.',
    ['fig-022', 'fig-053', 'fig-052', 'fig-051', 'rd:aquisicao.altura-1', 'rd:aquisicao.altura-2', 'rd:aquisicao.tomadas', 'rd:aquisicao.fisheye', 'rd:aquisicao.exposicao-manual', 'rd:metodo.fatores-indeterminados'], { status: 'final' }),
  S('10', 'Preparação dos dados', 'IV', 'light', 75,
    'Dois estados: nove etapas da Figura 23 e os modelos integrados (SAM 3 em ensaios, SIFT, RoMa v2, MoGe-2) · nuvem esparsa e densa com os indicadores da Tabela 1 e suas ressalvas.',
    ['fig-023', 'fig-026', 'fig-027', 'fig-028', 'fig-054', 'fig-055', 'tabela-01', 'rd:preparacao.modelos-integrados', 'rd:preparacao.sam3', 'rd:metodo.erro-concordancia'], { status: 'final' }),
  S('11', 'Reconstrução por Gaussian Splatting', 'IV', 'light', 75,
    'Dois estados: série comparativa fotografia × 30k/60k/120k em três enquadramentos (tamanho nativo; cortina só com enquadramento compatível) · irregularidades da Figura 61 (ampliação de 1,5× declarada) e critério do 60k, com configurações distintas (Quadro 7).',
    ['fig-058', 'fig-059', 'fig-060', 'fig-061', 'quadro-06', 'quadro-07', 'tabela-02', 'tabela-03', 'rd:reconstrucao.criterio-60k', 'rd:resultados.ganhos-120k', 'rd:resultados.irreg-causa'], { status: 'final', lab: 'lab-b' }),
  S('12', 'Otimização para publicação web', 'IV', 'light', 75,
    'Dois estados: 742,8 MB → SOG v2 de 45,7 MB (−93,84%) e quatro conceitos (SOG, LOD, Streamed SOG, controle gráfico) · escada de LODs (Tabela 4) com LOD 0 × nível escolhido e transferência após 8 s (ensaio local).',
    ['tabela-03', 'tabela-04', 'fig-064', 'fig-065', 'fig-040', 'quadro-10', 'rd:otimizacao.sog-reducao', 'rd:otimizacao.transferencia-8s'], { status: 'final' }),
  S('13', 'Modelagem complementar dos objetos', 'IV', 'light', 75,
    'Dois estados: por que complementar (Figura 88), fontes, procedimento (síntese da Figura 32) e procedência dos 109 GLB (32/4/73, sem fotogrametria atribuível) · Caixa 1 da fotografia à inspeção, com granito, Horizonte A e voçoroca; RMSE e IoU com ressalvas.',
    ['fig-032', 'fig-033', 'fig-035', 'fig-036', 'fig-037', 'fig-067', 'fig-088', 'rd:artefato.glb-producao', 'rd:resultados.sem-fotogrametria'], { status: 'final' }),
  S('14', 'Desenvolvimento da experiência web', 'IV', 'dark', 50,
    'Dois estados: visita e orientação na Figura 71 (marcadores numerados; controles da Figura 74c em emulação) · destaque, seleção e inspeção (Figuras 75a e 76b); faixa comum com os papéis da arquitetura: PlayCanvas desenha, SuperSplat Viewer exibe, Vercel hospeda.',
    ['fig-039', 'fig-071', 'fig-072', 'fig-074', 'fig-075', 'fig-076', 'quadro-10', 'rd:resultados.playcanvas-motor', 'rd:resultados.supersplat-viewer', 'rd:resultados.vercel-hospedagem'], { status: 'final' }),
  S('15', 'Conteúdos e animações', 'IV', 'dark', 50,
    'Dois estados: Figura 80 ligada ao Quadro 9 e cadeia de autoria (equipe → texto adaptado → voz gravada com o modo de voz do ChatGPT → sincronia) · Figuras 68 e 81 como demonstrações visuais, sem calibração física; sem vídeo local.',
    ['fig-068', 'fig-080', 'fig-081', 'quadro-09', 'quadro-12', 'rd:resultados.narracao-gpt', 'rd:resultados.conteudo-equipe', 'rd:resultados.demonstracoes-completo', 'rd:resultados.sem-calibracao'], { status: 'final' }),
  S('16', 'Dimensão da produção', 'IV', 'light', 40,
    'Um estado, composição editorial: Tabela 6 (2,99 mi gaussianas; 27 módulos e 113 itens; 109 GLB com procedência 32/4/73; 125 narrações, 1 h 15 min 39 s; 14 clipes), sem somar categorias · Tabela 7: uma tarde de campo, 29 dias entre marcos (não esforço), linha do tempo e tempos não recuperados sem estimativa.',
    ['tabela-06', 'tabela-07', 'rd:resultados.glb-distinto', 'rd:resultados.captura-auditoria', 'rd:resultados.tempos-indeterminados-8', 'rd:resultados.campo-total'], { status: 'final' }),
  S('17', 'Avaliação do artefato', 'IV', 'light', 55,
    'Dois estados: quatro dimensões (Quadro 11), oito unidades (Quadro 13) e exemplo U8 (Figura 95) com alcance e limite · 12 requisitos em segmentos rotulados (10 atendidos, 2 parciais: 2 e 8; sem porcentagem), 27 módulos e 79 testes (não é avaliação com visitantes), o que não foi demonstrado e transição para a Discussão.',
    ['quadro-11', 'quadro-13', 'quadro-14', 'fig-095', 'rd:avaliacao.req-sintese', 'rd:resultados.dez-dois', 'rd:resultados.testes-79', 'rd:resultados.sem-visitantes', 'rd:resultados.fora-avaliacao'], { status: 'final' }),
  S('18', 'Fotorrealismo como valor documental', 'V', 'dark', 60,
    'Dois estados: aparência, Figura 91 lado a lado (pontos de vista diferentes) com detalhe na resolução da figura e a interpretação literal "valor documental" (p. 142) · organização, Figura 87 com marcadores de correspondência e "cada registro responde a uma pergunta" (complementa, não substitui); aparência ≠ aferição.',
    ['fig-091', 'fig-087', 'rd:interpretacao.reconhecer-montagem', 'rd:interpretacao.valor-documental', 'rd:interpretacao.apos-reorganizacao', 'rd:interpretacao.perguntas-diferentes', 'rd:interpretacao.aferir-cor'], { status: 'final', lab: 'lab-c' }),
  S('19', 'Limitações e documentação integrada', 'V', 'light', 60,
    'Dois estados: configuração espacial como base e quatro finalidades do Quadro 16 com evidência na cena × registro complementar (Figuras 92, 89, 95–96, 93) · exemplo integrado da Maquete da Voçoroca (roteiro p. 60 → Figura 94b → 94c) e o roteiro institucional como decisivo, com créditos.',
    ['quadro-16', 'fig-092', 'fig-089', 'fig-095', 'fig-096', 'fig-093', 'fig-094', 'roteiro-p60', 'rd:interpretacao.reconhecer-recuperar', 'rd:interpretacao.etapa-propria', 'rd:interpretacao.roteiro-decisivo', 'rd:interpretacao.vocoroca-marcadores'], { status: 'final' }),
  S('20', 'Acessibilidade tecnológica e evolução da IA', 'V', 'light', 60,
    'Estado único: quatro dimensões que convergem para o artefato: equipamentos de consumo (Figura 22; ≈ 100 m² sem laser terrestre nem luz estruturada), ferramentas abertas com a condição de acesso de cada recurso (Figura 62; Quadro 15, Vercel como serviço comercial), modelos de IA no Spirula Studio (Figura 55; SAM 3 em ensaios, MoGe-2, RoMa v2) e agentes de programação (Figura 75a; atividades da p. 151) · decisões do pesquisador e reprodução como investigação futura.',
    ['quadro-15', 'fig-022', 'fig-062', 'fig-055', 'fig-075', 'rd:interpretacao.consumo-dispensou', 'rd:interpretacao.pilha-condicoes', 'rd:preparacao.modelos-integrados', 'rd:interpretacao.mascaras-indeterminada', 'rd:interpretacao.agentes-web', 'rd:interpretacao.pesquisador-definiu', 'rd:interpretacao.reproducao-futura', 'rd:interpretacao.opcao-concreta'], { status: 'final' }),
  S('21', 'Generalização conforme a DSR', 'V', 'light', 60,
    'Diagrama progressivo (PDF: estado completo): problema geral (p. 154) → caso (Figura 50a) e artefato (Figura 69) → oito diretrizes com a formulação exata do Quadro 17 em quatro agrupamentos gráficos → contextos propostos (p. 155), não realizados · níveis de rigor (derivado do caso, transferência proposta, validação futura) e condições de adaptação.',
    ['quadro-17', 'fig-050', 'fig-069', 'rd:interpretacao.problema-geral', 'rd:interpretacao.contribuicao-transferivel', 'rd:interpretacao.ctx-temporarias', 'rd:interpretacao.diretrizes-testar', 'rd:interpretacao.utilidade-depende'], { status: 'final' }),
  S('22', 'Retomada dos objetivos', 'VI', 'light', 30,
    'Estado único: a sequência a–d do slide 03 (mesmos títulos e sínteses) com a evidência de cada objetivo nas Considerações finais (Figuras 50b, 52b, 58c, 71; Quadro 4, 270 tomadas, 60.000 iterações, 27 módulos) · objetivo geral "alcançado" (p. 158) · Quadro 14 como avaliação distinta dos requisitos.',
    ['fig-050', 'fig-052', 'fig-058', 'fig-071', 'rd:conclusao.obj-a', 'rd:conclusao.obj-b', 'rd:conclusao.obj-c', 'rd:conclusao.obj-d', 'rd:conclusao.geral-alcancado', 'rd:conclusao.quadro14'], { status: 'final' }),
  S('23', 'Conclusão e trabalhos futuros', 'VI', 'dark', 30,
    'Dois estados: pergunta → resposta (Resumo; p. 158) → representação, integração e aplicabilidade → trabalhos futuros com a comparação entre técnicas em destaque (p. 160) · eco da capa (Figura 91b) e a frase final sobre a memória institucional (p. 161), com passagem para a demonstração.',
    ['fig-091', 'rd:pesquisa.pergunta', 'rd:conclusao.resumo-base', 'rd:conclusao.alcance-parcial', 'rd:conclusao.associacao-ampliou', 'rd:conclusao.futuro-comparar', 'rd:conclusao.fecho-memoria'], { status: 'final' }),
  S('24', 'Explore a exposição', 'VII', 'dark', 240,
    'Estado único: eco da capa com a Figura 71 (entrada real da visita no ambiente web) · Exposição Didática de Solos / Ambiente 3D interativo navegável · botão Explorar a exposição (janela separada, sem recarregar a apresentação; tecla E) · QR Code local com a URL escrita · identificação discreta e Obrigado! · roteiro da demonstração e contingência (tecla C) nas notas privadas.',
    ['fig-071', 'rd:avaliacao.demonstracao'], { status: 'final' }),
];

/**
 * Versão de defesa de 20 minutos (?version=20min; Etapa 6.1): 19 slides, um estado por slide, 20 min (16 min de exposição
 * e 4 min de demonstração). `num` dá o número exibido e o endereço (#slide-NN); `from` lista os slides
 * da versão completa que cada um condensa. A versão completa continua em MAIN (?version=complete).
 */
const D = (num, from, title, part, theme, duration, purpose, sources = []) =>
  S(`d${num}`, title, part, theme, duration, purpose, sources, { num, from, status: 'final' });

export const DEFENSE = [
  D('01', ['01'], 'Capa', 'I', 'dark', 15, 'Abertura, como na versão completa.', ['fig-091', 'logos']),
  D('02', ['02'], 'Introdução e problematização', 'I', 'dark', 40, 'Pergunta "o que permanece de uma exposição depois que ela é desmontada?", fotografia e contraste objeto × configuração.', ['fig-002']),
  D('03', ['03'], 'Pergunta de pesquisa e objetivos', 'I', 'light', 45, 'Pergunta, objetivo geral e os quatro objetivos específicos em estado único.', ['rd:pesquisa.pergunta', 'rd:pesquisa.objetivo-geral']),
  D('04', ['04'], 'Exposições museológicas e documentação', 'II', 'dark', 30, 'Fotografia anotada dos perfis de solo (Figura 91a) e registro das relações entre os elementos da montagem.', ['fig-091', 'quadro-01']),
  D('05', ['05'], 'Digitalização 3D e Gaussian Splatting', 'II', 'light', 60, 'Composição única: tecnologias de contexto, as quatro etapas da Figura 12 e esquema da gaussiana; fotorrealismo ≠ precisão dimensional.', ['fig-012', 'fig-013']),
  D('06', ['06'], 'Ambientes digitais interativos', 'II', 'dark', 30, 'Uma reconstrução ainda não é um ambiente de consulta: três exemplos externos citados no TCC.', ['fig-015', 'fig-018', 'fig-016']),
  D('07', ['07'], 'Design Science Research', 'III', 'earth', 45, 'Caracterização e as seis atividades da DSRM, com Design e desenvolvimento em destaque.', ['quadro-03']),
  D('08', ['08', '09'], 'Exposição e aquisição', 'IV', 'dark', 70, 'Exposição Didática de Solos e aquisição definitiva: 270 tomadas (540 fisheye), duas alturas, ajustes fixos e 211 fotografias de detalhe.', ['fig-019', 'fig-022', 'fig-053']),
  D('09', ['10'], 'Preparação dos dados', 'IV', 'light', 65, 'Spirula Studio e modelos integrados; imagens dos produtos intermediários e indicadores do alinhamento de referência (Tabela 1).', ['fig-023', 'fig-026', 'fig-027', 'fig-028', 'fig-054', 'fig-055', 'tabela-01']),
  D('10', ['11'], 'Reconstrução por Gaussian Splatting', 'IV', 'light', 65, 'Fotografia de referência × 30k, 60k e 120k nos enquadramentos originais; 60k selecionado.', ['fig-058', 'tabela-02']),
  D('11', ['12'], 'Compactação, LOD e streaming', 'IV', 'light', 70, '742,8 MB → 45,7 MB (−93,84%) e níveis de detalhe da Tabela 4 com as imagens reais.', ['tabela-03', 'tabela-04', 'fig-064']),
  D('12', ['13'], 'Modelagem complementar', 'IV', 'light', 70, 'Caixa 1: da fotografia à inspeção do modelo texturizado.', ['fig-035', 'fig-036', 'fig-037', 'fig-067']),
  D('13', ['14', '15', '16'], 'Artefato desenvolvido', 'IV', 'dark', 60, 'Dimensão do artefato (Tabela 6) e capturas reais de navegação, inspeção e conteúdos.', ['tabela-06', 'fig-071', 'fig-076', 'fig-080']),
  D('14', ['17'], 'Avaliação do artefato', 'IV', 'light', 65, 'Oito unidades de inspeção, 27 módulos, 79 testes e os 12 requisitos (10 atendidos, 2 parcialmente).', ['quadro-13', 'quadro-14']),
  D('15', ['18', '19'], 'Potencialidades e limitações', 'V', 'dark', 70, 'O que o Gaussian Splatting documenta e o que precisa ser complementado, com o exemplo integrado da voçoroca.', ['fig-091', 'fig-094', 'quadro-16']),
  D('16', ['20'], 'Acessibilidade tecnológica e IA', 'V', 'light', 50, 'Equipamentos de consumo, ferramentas abertas, modelos de IA e agentes de programação.', ['quadro-15', 'fig-022', 'fig-062', 'fig-055', 'fig-075']),
  D('17', ['21'], 'Generalização conforme a DSR', 'V', 'light', 60, 'Caso → oito diretrizes (Quadro 17) → contextos de aplicação propostos, ainda não avaliados.', ['quadro-17']),
  D('18', ['22', '23'], 'Objetivos, conclusão e trabalhos futuros', 'VI', 'light', 50, 'Objetivos com evidências, resposta à pergunta de pesquisa com limites e trabalhos futuros.', ['rd:conclusao.resumo-base']),
  D('19', ['24'], 'Explore a exposição', 'VII', 'dark', 240, 'Demonstração, como na versão completa.', ['fig-071']),
];

/**
 * Versão de defesa de 15 minutos (?version=15min), revisão de síntese: 18 slides de estado único, 750 s planejados
 * (12 min 30 s, incluindo 1 min 30 s de demonstração) e 2 min 30 s de margem até 15 min. Blocos: introdução
 * e fundamentação 2:25 (01–05), método 0:35 (06), desenvolvimento e resultados 5:25 (07–13), avaliação,
 * discussão e conclusão 2:35 (14–17), demonstração 1:30 (18). Pontos de controle: 3:00 início do slide 07;
 * 8:25 início do 14; 11:00 fim do 17; 12:30 fim da demonstração.
 * `from` indica o slide da revisão anterior (19 slides, tag v3.0-defesa-15min-19slides) e o módulo de origem.
 * O material suplementar desta versão é SUPPLEMENT (A01–A28), fora da contagem de tempo.
 */
const F = (num, from, title, part, theme, duration, purpose, sources = []) =>
  S(`f${num}`, title, part, theme, duration, purpose, sources, { num, from, status: 'final' });

export const SHORT = [
  F('01', ['d01'], 'Capa', 'I', 'dark', 15, 'Abertura, como nas demais versões.', ['fig-091', 'logos']),
  F('02', ['d02'], 'Problematização', 'I', 'dark', 30, 'Fotografia e a pergunta "o que permanece de uma exposição depois que ela é desmontada?"; o objeto permanece no acervo, a configuração expositiva pode desaparecer.', ['fig-002']),
  F('03', ['d03'], 'Pergunta de pesquisa e objetivos', 'I', 'light', 35, 'Pergunta e objetivo geral do TCC; objetivos específicos pelos verbos caracterizar, capturar, reconstruir e otimizar, desenvolver.', ['rd:pesquisa.pergunta', 'rd:pesquisa.objetivo-geral']),
  F('04', ['f04'], 'Documentação museológica', 'II', 'dark', 25, 'Fotografia anotada com os cinco elementos da montagem; documentar a exposição é registrar as relações entre espaço, objetos e informações.', ['fig-091', 'quadro-01']),
  F('05', ['d05'], 'Digitalização 3D e Gaussian Splatting', 'II', 'light', 40, 'Quatro etapas da Figura 12 e atributos da gaussiana; aparência fotorrealista ≠ precisão dimensional.', ['fig-012', 'fig-013']),
  F('06', ['d07'], 'Design Science Research', 'III', 'earth', 35, 'Seis atividades da DSRM com legendas curtas e Design e desenvolvimento em destaque; construção e avaliação do artefato como meio de investigação.', ['quadro-03']),
  F('07', ['f07'], 'Exposição-caso e aquisição', 'IV', 'dark', 45, 'Fotografias, 100 m², 270 tomadas, 540 fisheye, duas alturas, 1/160 s · ISO 100 · 5200 K e 211 fotografias complementares fora do treinamento.', ['fig-019', 'fig-022', 'fig-053']),
  F('08', ['f08'], 'Preparação dos dados no Spirula Studio', 'IV', 'light', 55, 'Etapas do Spirula Studio; capturas ampliadas de alinhamento (Fisheye e SIFT), reconstrução densa (RoMa v2) e estimativa geométrica (MoGe-2); 540/540, 1,162 px e 15,43 milhões de pontos, com as ressalvas essenciais.', ['quadro-05', 'tabela-01', 'fig-024', 'fig-027', 'fig-028', 'fig-055']),
  F('09', ['f09'], 'Parâmetros de treinamento no Spirula Studio', 'IV', 'dark', 45, 'Recortes ampliados do registro do ensaio de 120.000 iterações (mesma configuração do selecionado, exceto iterações), com legendas breves.', ['quadro-06', 'quadro-07']),
  F('10', ['f10'], 'Comparação entre os treinamentos', 'IV', 'light', 50, 'Fotografia × 30k, 60k e 120k com recortes ampliados; 60k selecionado; ensaios também diferiram em parâmetros.', ['fig-058', 'fig-059', 'fig-060', 'fig-061']),
  F('11', ['d11'], 'Otimização, SOG, LOD e publicação', 'IV', 'light', 45, '742,8 MB → 45,7 MB (−93,84%), quatro níveis de detalhe e as funções de SOG, LOD, streaming e controle gráfico; armazenamento ≠ carga gráfica.', ['tabela-03', 'tabela-04', 'fig-065']),
  F('12', ['d12'], 'Modelagem complementar', 'IV', 'light', 40, 'Caixa 1 em cinco etapas com legendas curtas; o Gaussian Splatting localiza o objeto, a modelagem complementar permite examiná-lo.', ['fig-035', 'fig-036', 'fig-088']),
  F('13', ['f13'], 'Artefato desenvolvido', 'IV', 'dark', 45, 'Navegação espacial, inspeção individual e conteúdos e animações; 27 módulos, 109 modelos, 14 clipes e 125 faixas.', ['tabela-06', 'fig-071', 'fig-076', 'fig-080']),
  F('14', ['d14'], 'Avaliação do artefato', 'IV', 'light', 50, 'Oito unidades, 27 módulos, 79 testes e 12 requisitos (10 atendidos, 2 parcialmente); avaliação pelo pesquisador, sem visitantes.', ['quadro-13', 'quadro-14']),
  F('15', ['f15', 'd16'], 'Potencialidades e limitações', 'V', 'dark', 45, 'Três potencialidades e três limitações; coleção de perfis e maquete da voçoroca; roteiro institucional e condições tecnológicas em síntese.', ['fig-091', 'fig-094', 'quadro-16']),
  F('16', ['d17'], 'Generalização e diretrizes', 'V', 'light', 30, 'Do caso a uma classe de problemas: as oito diretrizes do Quadro 17 em quatro grupos e três contextos ainda não avaliados.', ['quadro-17']),
  F('17', ['f18'], 'Conclusão e trabalhos futuros', 'VI', 'light', 30, 'Resposta à pesquisa, contribuição e três frentes de trabalhos futuros; conclusões restritas ao caso.', ['rd:conclusao.resumo-base']),
  F('18', ['d19'], 'Demonstração e encerramento', 'VII', 'dark', 90, 'Demonstração de 1 min 30 s, QR Code, endereço e agradecimento.', ['fig-071']),
];

/**
 * Material suplementar da versão de 15 minutos (A01–A28): biblioteca de evidências para a arguição,
 * fora da contagem de tempo. A chave xNN é estável (notas privadas e referências internas); o número
 * exibido e o endereço (A08, #slide-a08) vêm da posição na lista. `alias` indica o módulo e as notas
 * reutilizados (slide da versão de 20 minutos ou apêndice A1–A11). x24–x28 entraram na revisão de síntese:
 * slides detalhados da revisão anterior e o antigo slide 16 (condições tecnológicas).
 */
const X = (n, alias, title, theme, purpose, sources = []) => S(`x${n}`, title, 'AP', theme, 0, purpose, sources, { alias, status: 'final' });

export const SUPPLEMENT = [
  X('01', 'd06', 'Exemplos de ambientes interativos', 'dark', 'Antigo slide 06: navegação, camada informativa e Gaussian Splatting na web em exemplos externos citados no TCC.', ['fig-015', 'fig-018', 'fig-016']),
  X('02', 'a2', 'Configurações de captura', 'light', 'Insta360 X5: parâmetros (INSP de 11.904 × 5.952, 72 MP, f/2,0), alturas, espaçamento, exposição manual e o ensaio preliminar em modo automático (Figura 51).', ['fig-022', 'fig-051']),
  X('03', null, 'Configuração completa da preparação', 'light', 'Quadro 5 integral com as capturas originais da interface na execução de referência.', ['quadro-05', 'fig-024', 'fig-025']),
  X('04', null, 'Segmentação e máscaras', 'light', 'SAM 3 em ensaios, demonstração posterior (Figura 26), leitura de máscaras preexistentes e limites dos registros.', ['fig-026']),
  X('05', null, 'Correspondências e alinhamento', 'light', 'SIFT, matriz de correspondências, posições das câmeras, nuvem esparsa e indicadores de reprojeção (Tabela 1).', ['fig-027', 'fig-053', 'fig-054', 'tabela-01']),
  X('06', null, 'Reconstrução densa e mapas geométricos', 'light', 'RoMa v2, MoGe-2, profundidade relativa, normais e nuvem densa intermediária.', ['fig-028', 'fig-055']),
  X('07', null, 'Configuração completa do treinamento', 'light', 'Quadro 6 integral, registro de configuração do treinamento de 60.000 iterações e a Figura 29 como exemplo ilustrativo.', ['quadro-06', 'fig-029']),
  X('24', null, 'Registro anotado da configuração do treinamento', 'dark', 'Slide 09 da revisão anterior: captura completa do ensaio de 120.000 iterações com marcadores, recortes e a função de cada parâmetro.', ['quadro-06', 'quadro-07', 'fig-029']),
  X('08', 'a4', 'Diferenças entre os ensaios de treinamento', 'light', 'Quadro 6 e Tabela 2 (contagens de gaussianas) · Quadro 7 como matriz: os ensaios não diferem apenas no número de iterações.', ['quadro-06', 'quadro-07', 'tabela-02']),
  X('09', null, 'Evolução das reconstruções', 'light', 'Figuras 56 e 57: estados preservados de execuções distintas, sem formar uma sequência contínua.', ['fig-056', 'fig-057']),
  X('10', 'a5', 'Comparações detalhadas entre os treinamentos', 'light', 'Figuras 58–61 com recortes em tamanho nativo e detalhe sincronizado.', ['fig-058', 'fig-059', 'fig-060', 'fig-061']),
  X('11', null, 'Tratamento no SuperSplat', 'light', 'Figura 62: limpeza, tratamento e preparação para exportação.', ['fig-062']),
  X('12', 'a6', 'Otimização e níveis de detalhe', 'light', 'PLY, SOG, Streamed SOG e LOD (Tabelas 3 e 4, Figuras 64 e 65).', ['tabela-03', 'tabela-04', 'fig-064', 'fig-065']),
  X('13', 'a7', 'Redução uniforme e adaptativa (PSNR)', 'light', 'Tabela 5 e Figura 66: limites do indicador e comparação entre reduções.', ['tabela-05', 'fig-066']),
  X('14', null, 'Arquitetura da aplicação web', 'light', 'Figura 39: cena, PlayCanvas, navegação, colisão, modelos complementares, conteúdos e interface.', ['fig-039']),
  X('15', null, 'Colisão, interação e navegação guiada', 'light', 'Figuras 41–45: colisão voxelizada, volumes de interação, destaque, grade caminhável, percursos e minimapa.', ['fig-041', 'fig-042', 'fig-043', 'fig-044', 'fig-045']),
  X('16', null, 'Controle automático da qualidade gráfica', 'light', 'Figura 48, Quadro 10 e Figuras 82–83, sem generalização a todos os equipamentos.', ['fig-048', 'quadro-10', 'fig-082', 'fig-083']),
  X('17', null, 'Modelagem complementar: outros exemplos', 'light', 'Rochas, amostras, horizontes, maquetes e animações: registro fotográfico × estimativa geométrica.', ['fig-033', 'fig-034', 'fig-037', 'fig-038']),
  X('25', null, 'Artefato: componentes e dimensão', 'dark', 'Slide 13 da revisão anterior: listas completas dos três componentes e indicadores da Tabela 6 (113 itens, 95 estáticos e 14 animados, 11 clipes com narração, 1 h 15 min 39 s, 29 dias entre marcos).', ['tabela-06', 'fig-071', 'fig-076', 'fig-080']),
  X('18', 'a8', 'Matriz de requisitos', 'light', 'Os 12 requisitos (Quadro 14) com resultado e evidência; 10 atendidos e 2 parcialmente.', ['quadro-04', 'quadro-14']),
  X('19', null, 'Inspeção documental', 'light', 'As oito unidades avaliadas e exemplos das Figuras 86–96.', ['fig-086', 'fig-087', 'fig-089', 'fig-090', 'fig-092', 'fig-093', 'fig-095', 'fig-096']),
  X('20', 'a9', 'Tempos de produção e processamento', 'light', 'Tabela 7: durações registradas, intervalos, marcos e durações não determinadas.', ['tabela-07']),
  X('26', null, 'Potencialidades e limitações: detalhamento', 'dark', 'Slide 15 da revisão anterior: as seis potencialidades, as sete limitações e o papel do roteiro institucional, com as Figuras 91 e 94.', ['fig-091', 'fig-094', 'quadro-16']),
  X('27', 'd16', 'Condições tecnológicas', 'light', 'Antigo slide 16: equipamentos de consumo, ferramentas abertas, modelos de IA e agentes de programação; decisões do pesquisador.', ['quadro-15']),
  X('22', 'a11', 'Uso da IA e contribuição autoral', 'light', 'Ferramentas no fluxo, cadeia das narrações e responsabilidade do pesquisador.', []),
  X('21', 'a10', 'Diretrizes e generalização', 'light', 'Quadro 17 ampliado: as oito diretrizes com a evidência no caso e a aplicação em outra exposição, ainda não validada.', ['quadro-17']),
  X('28', null, 'Objetivos, evidências e trabalhos futuros', 'light', 'Slide 18 da revisão anterior: atendimento a cada objetivo específico com evidências, resposta integral e os seis trabalhos futuros.', ['rd:conclusao.resumo-base']),
  X('23', 'a1', 'Referências', 'light', 'Referências citadas na apresentação, com o texto ABNT do TCC (p. 162–173).', ['references']),
].map((s, i) => ({ ...s, num: `a${String(i + 1).padStart(2, '0')}` }));

/**
 * Versão consolidada (padrão; também ?version=consolidada): seleção dos melhores slides das três versões anteriores,
 * na sequência definida pelo autor (consolidação de 7 dez. 2026). 18 slides de estado único; um arquivo
 * por slide em src/final/ (kNN-*.js), para que a alteração de um slide não afete os demais nem as outras
 * versões. `from` registra a origem nos PDFs de referência (página física): A = apresentacao-completa.pdf
 * (24 slides, 37 páginas), B = apresentacao-defesa-15min.pdf (18 slides), C = apresentacao-defesa-20min.pdf
 * (19 slides). `alias` indica as notas reaproveitadas. Durações provisórias (o roteiro oral e o
 * encerramento ainda serão definidos). Material suplementar: SUPPLEMENT (A01–A28) e PENDING (P1–P6).
 */
const K = (num, alias, from, title, part, theme, duration, purpose, sources = []) =>
  S(`k${num}`, title, part, theme, duration, purpose, sources, { num, alias, from, status: 'final' });

export const FINAL_TARGET_MIN = 15;

export const FINAL = [
  K('01', '01', ['A p. 1'], 'Capa', 'I', 'dark', 15, 'Como na versão completa.', ['fig-091', 'logos']),
  K('02', '02', ['A p. 2'], 'Introdução e problematização', 'I', 'dark', 45, 'Como na versão completa (estado final, sem passos).', ['fig-002']),
  K('03', '03', ['A p. 3'], 'Pergunta de pesquisa e objetivos', 'I', 'light', 45, 'Como na versão completa (estado final, sem passos).', ['rd:pesquisa.pergunta', 'rd:pesquisa.objetivo-geral']),
  K('04', '04', ['A p. 4'], 'Documentar uma exposição', 'II', 'dark', 40, 'Como na versão completa (estado final, sem passos).', ['fig-091', 'quadro-01']),
  K('05', 'f05', ['B p. 5', 'A p. 7'], 'Digitalização 3D e Gaussian Splatting', 'II', 'light', 45, 'Composição da versão de 18 slides; o bloco "Aparência fotorrealista ≠ precisão dimensional" dá lugar à Figura 13 (Innoarea).', ['fig-012', 'fig-013']),
  K('06', '06', ['A p. 8'], 'Uma reconstrução ainda não é um ambiente de consulta', 'II', 'dark', 40, 'Como na versão completa (estado final, sem passos).', ['fig-015', 'fig-018', 'fig-016']),
  K('07', 'f06', ['B p. 6'], 'Design Science Research', 'III', 'earth', 35, 'Como na versão de 18 slides.', ['quadro-03']),
  K('08', 'f07', ['B p. 7', 'A p. 10'], 'Exposição Didática de Solos', 'IV', 'dark', 35, 'A exposição-caso na linguagem da versão de 18 slides: fotografias, cerca de 100 m², 27 módulos e o roteiro institucional.', ['fig-019']),
  K('09', '09', ['A p. 11', 'A p. 12', 'B p. 7'], '270 tomadas 360° em duas passagens', 'IV', 'light', 45, 'Equipamento e cobertura da versão completa com os ajustes manuais 1/160 s · ISO 100 · 5200 K.', ['fig-022', 'fig-053']),
  K('10', 'f08', ['A p. 13', 'B p. 8'], 'Preparação dos dados no Spirula Studio', 'IV', 'light', 45, 'Fluxo de etapas e modelos (SAM 3, SIFT, RoMa v2, MoGe-2) com imagens reais.', ['fig-023', 'fig-026', 'fig-027', 'fig-028']),
  K('11', 'f08', ['A p. 14', 'B p. 8'], 'Preparação dos dados no Spirula Studio: resultados intermediários', 'IV', 'light', 40, 'Nuvem esparsa e câmeras, nuvem densa e indicadores da execução de referência.', ['fig-054', 'fig-055', 'tabela-01']),
  K('12', 'f10', ['A p. 15', 'A p. 16', 'B p. 10'], 'Três treinamentos, a mesma fotografia', 'IV', 'light', 50, 'Como na versão de 18 slides, que já reúne as páginas 15 e 16 da versão completa.', ['fig-058', 'fig-059', 'fig-060', 'fig-061']),
  K('13', 'f11', ['A p. 17', 'A p. 18', 'B p. 11'], 'Do arquivo de 742,8 MB ao navegador', 'IV', 'light', 45, 'Composição da versão de 18 slides: PLY × SOG, funções dos recursos e os quatro níveis de detalhe.', ['tabela-03', 'tabela-04', 'fig-064']),
  K('14', 'f12', ['A p. 19', 'A p. 20', 'B p. 12'], 'Modelagem complementar', 'IV', 'light', 40, 'Como na versão de 18 slides, que já reúne as páginas 19 e 20 da versão completa.', ['fig-035', 'fig-036', 'fig-088']),
  K('15', '20', ['A p. 32'], 'Condições tecnológicas que viabilizaram o artefato', 'IV', 'light', 45, 'Como na versão completa.', ['quadro-15']),
  K('16', 'f13', ['A p. 21–24', 'B p. 13'], 'O artefato desenvolvido', 'IV', 'dark', 50, 'Três colunas da versão de 18 slides: navegação espacial, inspeção individual, conteúdos e animações; indicadores da produção.', ['tabela-06', 'fig-071', 'fig-076', 'fig-080']),
  K('17', 'd15', ['C p. 15'], 'Potencialidades e limitações do Gaussian Splatting', 'V', 'dark', 60, 'Como na versão de 19 slides.', ['fig-091', 'fig-094', 'quadro-16']),
  K('18', 'f14', ['A p. 26', 'A p. 27', 'B p. 14'], 'O que a avaliação verificou e o que não verificou', 'V', 'light', 50, 'Composição da versão de 18 slides: indicadores, os 12 requisitos e as duas limitações; avaliação pelo pesquisador, sem visitantes.', ['quadro-13', 'quadro-14']),
];

/**
 * Conteúdos ainda não definidos na versão consolidada (P1–P6): preservados fora da sequência principal,
 * no material suplementar, até o autor decidir se entram depois do slide 18. As variantes das versões
 * A e C continuam nas respectivas versões.
 */
const P = (n, alias, from, title, theme, purpose) => S(`p${n}`, title, 'AP', theme, 0, purpose, [], { num: `p${n}`, alias, from, status: 'final' });

export const PENDING = [
  P('1', 'f09', ['B p. 9'], 'A definir · Parâmetros de treinamento no Spirula Studio', 'dark', 'Slide 09 da versão de 18 slides.'),
  P('2', '16', ['A p. 25'], 'A definir · O tamanho da produção', 'light', 'Slide 16 da versão completa.'),
  P('3', 'f16', ['B p. 16'], 'A definir · Generalização e diretrizes da DSR', 'light', 'Slide 16 da versão de 18 slides (A p. 33 e C p. 17 nas respectivas versões).'),
  P('4', '22', ['A p. 34'], 'A definir · Retomada dos objetivos', 'light', 'Slide 22 da versão completa.'),
  P('5', 'f17', ['B p. 17'], 'A definir · Conclusão e trabalhos futuros', 'light', 'Slide 17 da versão de 18 slides (A p. 35–36 e C p. 18 nas respectivas versões).'),
  P('6', 'f18', ['B p. 18'], 'A definir · Demonstração e agradecimentos', 'dark', 'Slide de demonstração, com QR Code, endereço e agradecimento.'),
];

/**
 * Apresentação definitiva de defesa (padrão; também ?version=definitiva): revisão de 7 dez. 2026 depois do ensaio
 * que passou de 30 minutos com a versão consolidada. 16 slides de estado único, um arquivo por slide em
 * src/definitive/ (gNN-*.js), 765 s planejados (12 min 45 s: 9 min 45 s de exposição e 3 min de demonstração)
 * e 2 min 15 s de margem até 15 min. Eram 14 slides: a pedido do autor, a exposição-caso e a aquisição (06 e 07)
 * e a preparação no Spirula Studio (08 e 09) foram divididas em dois slides cada, sem aumentar o tempo.
 * Pontos de controle do tempo acumulado: 2:30 fim da fundamentação e do método (05) · 5:20 fim da reconstrução
 * (10) · 7:45 artefato apresentado (13) · 9:45 fim da exposição oral (15) · 12:45 fim da demonstração (16).
 * `from` indica o slide da versão consolidada (kNN) de origem. Tempos planejados, a validar em ensaio
 * cronometrado. Material suplementar: SUPPLEMENT (A01–A28) seguido de ARCHIVE (A29–A50: slides completos da
 * versão consolidada e conteúdos que ficaram fora da sequência).
 */
const G = (num, alias, from, title, part, theme, duration, purpose, sources = [], extra = {}) =>
  S(`g${num}`, title, part, theme, duration, purpose, sources, { num, alias, from, status: 'final', ...extra });

export const DEFINITIVE_TARGET_MIN = 15;

export const DEFINITIVE = [
  G('01', '01', ['k01'], 'Capa', 'I', 'dark', 10, 'Como na versão consolidada.', ['fig-091', 'logos']),
  G('02', 'f02', ['k02', 'k04'], 'Problematização', 'I', 'dark', 30, 'Fotografia, pergunta e o contraste entre o que permanece e o que pode se perder; documentar uma exposição é registrar os objetos e as relações entre eles.', ['fig-002']),
  G('03', 'f03', ['k03'], 'Pergunta de pesquisa e objetivos', 'I', 'light', 30, 'Pergunta e objetivo geral do TCC; objetivos específicos pelos verbos caracterizar, capturar, reconstruir e otimizar, desenvolver.', ['rd:pesquisa.pergunta', 'rd:pesquisa.objetivo-geral']),
  G('04', 'f05', ['k05'], 'Digitalização 3D e Gaussian Splatting', 'II', 'light', 45, 'Tecnologias de digitalização, quatro etapas em rótulos curtos, atributos da gaussiana e a Figura 13 (Innoarea).', ['fig-012', 'fig-013']),
  G('05', 'f06', ['k07'], 'Design Science Research', 'III', 'earth', 35, 'Pesquisa aplicada, exploratória e qualitativa; seis atividades da DSRM com o desenvolvimento em destaque.', ['quadro-03']),
  G('06', 'f07', ['k08'], 'Exposição Didática de Solos', 'IV', 'dark', 20, 'A exposição-caso: fotografias da montagem, cerca de 100 m² e o roteiro institucional.', ['fig-019']),
  G('07', 'f07', ['k09'], 'Aquisição das imagens', 'IV', 'dark', 25, 'Captura com a Insta360 X5 em duas alturas: 270 tomadas (540 imagens fisheye), ajustes manuais fixos e 211 fotografias complementares.', ['fig-022', 'tabela-06']),
  G('08', 'f08', ['k10'], 'Preparação dos dados no Spirula Studio', 'IV', 'light', 35, 'As nove etapas do fluxo e o que cada modelo integrado faz (SAM 3, SIFT, RoMa v2, MoGe-2), com imagens reais.', ['fig-026', 'fig-027', 'fig-028']),
  G('09', 'f08', ['k11'], 'Preparação dos dados: resultados intermediários', 'IV', 'light', 30, 'Nuvem esparsa com as câmeras e nuvem densa intermediária; 540 de 540 imagens, erro de reprojeção e 15,43 milhões de pontos, com as ressalvas essenciais.', ['fig-054', 'fig-055', 'tabela-01']),
  G('10', 'f10', ['k12'], 'Três treinamentos, a mesma fotografia', 'IV', 'light', 60, 'Fotografia de referência e 30.000, 60.000 e 120.000 iterações, como no slide 12 da versão consolidada; 60.000 selecionada; os ensaios também diferiram em parâmetros de treinamento.', ['fig-058', 'fig-059', 'fig-060', 'fig-061', 'quadro-07']),
  G('11', 'f11', ['k13'], 'Otimização para o navegador', 'IV', 'light', 50, '742,8 MB → 45,7 MB (93,84% de redução de armazenamento) e quatro níveis de detalhe; armazenamento ≠ carga gráfica.', ['tabela-03', 'tabela-04', 'fig-065']),
  G('12', 'f12', ['k14'], 'Modelagem complementar', 'IV', 'light', 50, 'Caixa 1 de Formação do Solo em cinco etapas; o Gaussian Splatting localiza o objeto, a modelagem complementar permite examiná-lo.', ['fig-035', 'fig-036', 'fig-088']),
  G('13', 'f13', ['k16'], 'O artefato desenvolvido', 'IV', 'dark', 45, 'Navegação, inspeção e conteúdos em três colunas; 27 módulos, 109 modelos 3D únicos, 14 clipes de animação e 125 faixas narradas.', ['tabela-06', 'fig-071', 'fig-076', 'fig-080']),
  G('14', 'f14', ['k18'], 'Avaliação do artefato', 'IV', 'light', 60, 'Oito unidades, 27 módulos, 79 testes e os 12 requisitos (10 atendidos, 2 parcialmente); avaliação pelo pesquisador, sem estudo com visitantes.', ['quadro-13', 'quadro-14']),
  G('15', 'f17', ['k17', 'p5'], 'Discussão, contribuição e conclusão', 'V', 'dark', 60, 'Potencialidades e limitações com a Figura 91, resposta à pergunta de pesquisa, contribuição e trabalhos futuros em quatro itens.', ['fig-091', 'quadro-17'], { partTitle: 'Discussão e considerações finais' }),
  G('16', '24', ['p6'], 'Demonstração e agradecimentos', 'VII', 'dark', 180, 'Demonstração de 3 minutos, QR Code, endereço e agradecimento.', ['fig-071']),
];

/**
 * Complemento do material suplementar da apresentação definitiva (A29–A50): os slides completos da versão
 * consolidada que foram simplificados, unidos ou retirados da sequência principal (k02–k18) e os conteúdos
 * que já estavam fora dela (P1–P5). Mesmos módulos, sem alteração; o número vem da posição depois de A28.
 */
export const ARCHIVE = [
  ...FINAL.filter((s) => s.key !== 'k01').map((s) => ({ ...s, purpose: `Slide ${s.num} da versão consolidada (18 slides), completo.` })),
  ...PENDING.filter((s) => s.key !== 'p6').map((s) => ({ ...s, title: s.title.replace('A definir · ', '') })),
].map((s, i) => ({ ...s, part: 'AP', duration: 0, strip: true, num: `a${SUPPLEMENT.length + i + 1}` }));

export const APPENDIX = [
  S('a1', 'Referências principais', 'AP', 'light', 0, 'Seis estados por eixo temático: as 50 referências citadas na apresentação, com o texto ABNT integral do TCC (p. 162–173); o último estado reúne as fontes das figuras de terceiros.', ['references'], { status: 'final' }),
  S('a2', 'Configurações da Insta360 X5', 'AP', 'light', 0, 'Dois estados: configuração e cobertura (Figura 22, parâmetros documentados, esquema das duas passagens sem escala) · por que padronizar exposição, ISO e balanço de branco, com o ensaio preliminar em modo automático (Figura 51) como observação de desenvolvimento.', ['fig-022', 'fig-051', 'rd:aquisicao.insp', 'rd:aquisicao.exposicao-manual', 'rd:aquisicao.altura-1', 'rd:aquisicao.altura-2'], { status: 'final' }),
  S('a3', 'Configurações de preparação dos dados', 'AP', 'light', 0, 'Dois estados: as nove etapas do Spirula Studio e o papel de SIFT, RoMa v2, MoGe-2 e SAM 3 (usado, ensaiado ou apenas disponível) · Quadro 5 integral e Tabela 1; pontos de nuvem não são gaussianas.', ['quadro-05', 'tabela-01'], { status: 'final' }),
  S('a4', 'Parâmetros dos treinamentos', 'AP', 'light', 0, 'Dois estados: Quadro 6 integral e Tabela 2 ("não determinada" como no TCC) · Quadro 7 como matriz, com as células que diferem marcadas; diferenças não atribuíveis só às iterações.', ['quadro-06', 'quadro-07', 'tabela-02'], { status: 'final' }),
  S('a5', 'Comparações detalhadas das reconstruções', 'AP', 'light', 0, 'Quatro estados: comparador das Figuras 58–60 em tamanho nativo · detalhe sincronizado nas quatro vistas · Figura 61 sem ampliação · Figuras 56 e 63 (comparação aproximada, sem cortina).', ['fig-058', 'fig-059', 'fig-060', 'fig-061', 'fig-056', 'fig-063'], { status: 'final' }),
  S('a6', 'Gaussianas por LOD', 'AP', 'light', 0, 'Cinco estados: Tabela 4 e Figura 64 · Figura 65 · organização regional do Streamed SOG · transferência e fluidez (Tabela 3) · funções distintas de compactação, LOD, carregamento progressivo e controle gráfico.', ['tabela-03', 'tabela-04', 'fig-064', 'fig-065'], { status: 'final' }),
  S('a7', 'Resultados de PSNR', 'AP', 'light', 0, 'Três estados: definição e limites do indicador · as duas séries dos treinamentos, cada uma com sua referência · Tabela 5 integral com a diferença por linha e Figura 66.', ['tabela-05', 'fig-066', 'rd:reconstrucao.psnr-treino', 'rd:reconstrucao.psnr-detalhe'], { status: 'final' }),
  S('a8', 'Matriz completa de requisitos', 'AP', 'light', 0, 'Dois estados de seis linhas: os 12 requisitos do Quadro 14 com o resultado e a evidência integrais; 10 atendidos e 2 parcialmente atendidos, sem nota global nem porcentagem.', ['quadro-14'], { status: 'final' }),
  S('a9', 'Tempos de desenvolvimento', 'AP', 'light', 0, 'Dois estados: linha do tempo de 28 out. a 26 nov. de 2026 com períodos, marcos e durações distinguidos · Tabela 7 integral; horas efetivas não estimadas.', ['tabela-07'], { status: 'final' }),
  S('a10', 'Diretrizes da DSR', 'AP', 'light', 0, 'Dois estados de quatro linhas: as oito diretrizes do Quadro 17 com evidência no caso estudado e aplicação em outra exposição, ainda não validada.', ['quadro-17'], { status: 'final' }),
  S('a11', 'Uso da IA e contribuição autoral', 'AP', 'light', 0, 'Três estados: ferramentas no fluxo e seus limites · cadeia das narrações · assistência e responsabilidade do pesquisador, sem percentuais de contribuição.', ['rd:artefato.ia-responsabilidade', 'rd:artefato.narracao-ia', 'rd:artefato.agentes'], { status: 'final' }),
];

export const LAB = [
  S('lab-a', 'Protótipo A · conceitual', 'LAB', 'light', 0, 'Prévia de design do futuro slide 05 (Figura 12 redesenhada em SVG).', ['fig-012'], { status: 'prototype', target: '05' }),
  S('lab-b', 'Protótipo B · técnico', 'LAB', 'light', 0, 'Prévia de design do futuro slide 11 (Figuras 58–61, alternância 30k/60k/120k).', ['fig-058', 'fig-059', 'fig-060', 'fig-061'], { status: 'prototype', target: '11' }),
  S('lab-c', 'Protótipo C · impacto', 'LAB', 'dark', 0, 'Prévia de design do futuro slide 18 (Figura 91, lado a lado).', ['fig-091', 'fig-086', 'fig-087'], { status: 'prototype', target: '18' }),
];
