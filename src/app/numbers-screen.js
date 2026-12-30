import { h, fill, field, select, button } from '../core/dom.js';
import { autosaver } from '../ui/autosave.js';
import { loadSample } from '../ui/empty.js';
import { figure, defaultAnchor, money } from '../rules/numbers.js';
import { TONES } from '../rules/words.js';
import { offerOf, saveOffer } from './state.js';
import { proofInputs, termList } from './extras.js';

export function numbersScreen(ctx) {
  const offer = structuredClone(offerOf(ctx));
  const saver = autosaver(ctx, () => saveOffer(ctx, offer));
  const hint = h('p', { class: 'hint' });
  const showAnchor = () => {
    const [low, high] = [figure(offer.low), figure(offer.high)];
    fill(hint, low && high ? `Left blank, your anchor is ${money(defaultAnchor(low, high), offer.currency)}.` : 'Left blank, your anchor sits three quarters of the way up the band.');
  };
  const set = (key, value) => {
    offer[key] = value;
    showAnchor();
    saver.touch();
  };
  const input = (key, label, props = {}, note) => {
    const el = h('input', { value: offer[key], maxlength: 80, ...props, oninput: () => set(key, el.value) });
    return field(label, el, note);
  };
  const amount = (key, label, note) => input(key, label, { inputmode: 'decimal' }, note);
  const check = (key, label) => h('label', { class: 'check' },
    h('input', { type: 'checkbox', checked: offer[key], onchange: (e) => set(key, e.target.checked) }), ` ${label}`);
  const anchor = amount('anchor', 'Your anchor');
  const reset = button('Reset anchor', () => {
    anchor.querySelector('input').value = '';
    set('anchor', '');
    ctx.announce('Anchor reset.');
  });
  const walk = amount('walkaway', 'Walk-away figure', 'Private. It never appears in the script, email, copy or print.');
  walk.classList.add('no-print');
  showAnchor();
  const go = async () => {
    saver.touch();
    await saver.flush();
    ctx.go('script');
  };
  return [
    h('h1', null, 'Your numbers'),
    !ctx.store.data.offers.length && h('p', null, button('Try sample data', () => loadSample(ctx))),
    h('div', { class: 'pair' },
      h('section', { class: 'card' }, h('h2', null, 'The offer'), input('company', 'Company'), input('role', 'Role'), input('recruiter', "Recruiter's first name"),
        input('currency', 'Currency', { maxlength: 5 }), field('Salary period', select(offer.period, ['year', 'month'], { onchange: (e) => set('period', e.target.value) })),
        amount('offered', 'Offered base'), check('noNumberYet', 'They have not named a number yet')),
      h('section', { class: 'card' }, h('h2', null, 'Your range'), amount('low', 'Band low'), amount('high', 'Band high'), anchor, hint, reset,
        walk)),
    proofInputs(offer, saver),
    termList(offer, saver),
    h('section', { class: 'card' }, field('Tone', select(offer.tone, TONES, { onchange: (e) => set('tone', e.target.value) })),
      check('process', 'I have another process underway')),
    button('See my script', go, 'primary'),
  ];
}
