/**
 * Ponto de entrada. Modos:
 *   (padrão)            apresentação
 *   ?mode=presenter     janela do apresentador
 *   ?print=main|plan|appendix|lab|preview   impressão / exportação PDF
 *   ?version=complete   versão completa (24 slides); sem o parâmetro, versão de defesa (19 slides)
 */
import './styles/fonts.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/deck.css';
import './styles/components.css';
import './styles/slides.css';
import './styles/defense/index.css';
import './styles/appendix.css';
import './styles/contingency.css';
import './styles/lab.css';
import './styles/presenter.css';
import './styles/print.css';

import { createDeck } from './core/deck.js';
import { createPresenter } from './core/presenter.js';
import { createPrint } from './core/print.js';

const params = new URLSearchParams(location.search);
const root = document.getElementById('app');

if (params.get('print')) {
  createPrint(root, params.get('print'), params.get('all') === '1');
} else if (params.get('mode') === 'presenter') {
  createPresenter(root);
} else {
  const deck = createDeck(root);
  root.addEventListener('deck-zoom', (e) => deck.openLightbox(e.detail));
}
