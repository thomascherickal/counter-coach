import { h, fill, button } from '../core/dom.js';
import { CARDS, QUICK, LOCAL_LAW } from '../rules/cards.js';
import { session, nextQueue, fillIn } from '../rules/deck.js';
import { position, money } from '../rules/numbers.js';
import { chosenTerms } from '../rules/script.js';
import { offerOf, saveRecord } from './state.js';

function values(offer) {
  const p = position(offer);
  const sum = (n) => (n ? money(n, offer.currency) : '[figure]');
  return {
    anchor: sum(p.anchor), offer: sum(p.offered), role: offer.role || '[role]', company: offer.company || '[company]',
    term: chosenTerms(offer)[0]?.[2] ?? '[one other term]',
  };
}

export function practiceScreen(ctx, [set]) {
  const cards = set === 'quick' ? CARDS.filter((c) => QUICK.includes(c.id)) : CARDS;
  const mine = values(offerOf(ctx));
  let queue = session(cards, ctx.store.data.marks, ctx.now());
  const stage = h('div', { class: 'stage', 'aria-live': 'polite' });
  const rate = async (rating) => {
    const [first] = queue;
    queue = nextQueue(queue, rating);
    await saveRecord(ctx, 'marks', { id: first.id, rating, at: ctx.now() });
    show(false);
  };
  const show = (turned) => {
    const [c] = queue;
    if (!c) return fill(stage, h('section', { class: 'card flash' }, h('h2', null, 'Done for now'), h('p', null, 'Smooth cards come back in three days.')));
    fill(stage, h('section', { class: 'card flash' }, h('p', { class: 'hint' }, `${queue.length} to go`), h('h2', null, c.front),
      turned
        ? [h('p', null, fillIn(c.back, mine)), h('p', { class: 'hint' }, c.why), c.id === 'current' && h('p', { class: 'hint' }, LOCAL_LAW),
          h('div', { class: 'row' }, button('Smooth', () => rate('Smooth'), 'primary'), button('Shaky', () => rate('Shaky')))]
        : button('Show a calm reply', () => show(true), 'primary big')));
    return stage.querySelector('button').focus({ preventScroll: true });
  };
  show(false);
  return [
    h('h1', null, set === 'quick' ? 'Ten-minute set' : 'Practice'),
    h('p', { class: 'row' }, set === 'quick'
      ? h('a', { class: 'btn', href: '#/practice' }, 'All cards')
      : h('a', { class: 'btn', href: '#/practice/quick' }, 'Ten-minute set')),
    stage,
  ];
}
