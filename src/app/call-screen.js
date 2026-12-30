import { h, fill, button } from '../core/dom.js';
import { position } from '../rules/numbers.js';
import { callScript } from '../rules/script.js';
import { offerOf } from './state.js';
import { stop } from './script-screen.js';

export function callScreen(ctx) {
  const offer = offerOf(ctx);
  const p = position(offer);
  if (p.error) return stop('Call mode', p.error);
  const cards = callScript(offer, p);
  let at = 0;
  const stage = h('div', { class: 'stage', 'aria-live': 'polite' });
  const show = (step) => {
    at = Math.min(cards.length - 1, Math.max(0, at + step));
    const c = cards[at];
    fill(stage, h('section', { class: `card flash${c.pause ? ' pause' : ''}` },
      h('p', { class: 'hint' }, `${at + 1} of ${cards.length}`), h('h2', null, c.title), h('p', null, c.text)));
  };
  const keys = (event) => {
    if (event.key === 'ArrowRight') show(1);
    if (event.key === 'ArrowLeft') show(-1);
  };
  let start = null;
  stage.addEventListener('pointerdown', (e) => { start = e.clientX; });
  stage.addEventListener('pointerup', (e) => {
    if (start !== null && Math.abs(e.clientX - start) > 50) show(e.clientX < start ? 1 : -1);
    start = null;
  });
  const doc = ctx.win.document;
  doc.addEventListener('keydown', keys);
  // Keeping the screen on is a kindness, not a need: ignore a refusal.
  const lock = Promise.resolve(ctx.win.navigator.wakeLock?.request('screen')).catch(() => null);
  ctx.onLeave(() => {
    doc.removeEventListener('keydown', keys);
    lock.then((held) => held?.release());
  });
  show(0);
  return [
    h('h1', null, 'Call mode'),
    stage,
    h('div', { class: 'row spread' }, button('Back', () => show(-1), 'big'), button('Next', () => show(1), 'big primary')),
    h('p', null, h('a', { href: '#/script' }, 'Leave call mode')),
  ];
}
