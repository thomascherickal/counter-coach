import { h, button } from '../core/dom.js';
import { copyText } from '../core/files.js';
import { position, reading } from '../rules/numbers.js';
import { callScript, scriptText, hasBrackets } from '../rules/script.js';
import { offerOf } from './state.js';

export async function copyAndWarn(ctx, text) {
  if (!(await copyText(text))) return ctx.toast('Copying is blocked in this browser.');
  return ctx.toast(hasBrackets(text) ? 'Copied. Fill in the [brackets] before you use it.' : 'Copied.');
}

export const stop = (title, error) => [h('h1', null, title), h('p', { class: 'note bad', role: 'alert' }, error),
  h('p', null, h('a', { class: 'btn primary', href: '#/' }, 'Go to your numbers'))];

export const card = (c) => h('li', { class: `card line${c.pause ? ' pause' : ''}` }, h('h3', null, c.title), h('p', null, c.text));

export function scriptScreen(ctx) {
  const offer = offerOf(ctx);
  const p = position(offer);
  if (p.error) return stop('Call script', p.error);
  const cards = callScript(offer, p);
  return [
    h('h1', null, 'Call script'),
    h('div', { class: 'reading no-print' }, reading(p, offer.currency).map((line) => h('p', { class: 'note' }, line))),
    h('p', { class: 'row no-print' }, h('a', { class: 'btn primary', href: '#/call' }, 'Call mode'),
      button('Copy script', () => copyAndWarn(ctx, scriptText(cards))), button('Print', () => ctx.win.print())),
    h('ol', { class: 'script' }, cards.map(card)),
    h('p', { class: 'hint' }, 'General guidance, not legal or financial advice.'),
  ];
}
