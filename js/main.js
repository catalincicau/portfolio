/**
 * Ponto de entrada do portfólio.
 * Importa e inicializa cada módulo de forma independente.
 * A ordem de inicialização não é crítica — cada módulo é auto-contido.
 */
import { initTheme } from './theme.js';
import { initNavigation } from './navigation.js';
import { initScrollEffects } from './scroll.js';
import { initRailClock } from './railClock.js';
import { initTerminal } from './terminal.js';
import { initCommandPalette } from './palette.js';
import { loadPortfolio } from './portfolio.js';
import { initCvButton } from './cvButton.js';

// Nota: o heroAlign.js foi removido — o novo layout do hero
// (nome+foto ao lado, terminal por baixo) resolve o alinhamento
// com CSS puro (align-items: center na grelha .hero-top).

initTheme();
initNavigation();
initScrollEffects();
initRailClock();
initTerminal();
initCommandPalette();
loadPortfolio();
initCvButton();