import { h, fill, field, button } from '../core/dom.js';
import { TERMS } from '../rules/words.js';

export function proofInputs(offer, saver) {
  return h('section', { class: 'card' }, h('h2', null, 'Proof points'),
    h('p', { class: 'hint' }, 'Up to three short results. A number makes each one count.'),
    offer.proofs.map((proof, i) => {
      const warn = h('p', { class: 'hint warn-text', 'aria-live': 'polite' });
      const check = () => fill(warn, proof.text.trim() && !/\d/.test(proof.text) ? 'This one has no number. Add one if you measured it.' : '');
      const edit = (key, el) => () => {
        proof[key] = el.value;
        check();
        saver.touch();
      };
      const text = h('input', { value: proof.text, maxlength: 200 });
      const link = h('input', { type: 'url', value: proof.link, maxlength: 300 });
      text.addEventListener('input', edit('text', text));
      link.addEventListener('input', edit('link', link));
      check();
      return h('div', { class: 'grid' }, field(`Proof ${i + 1}`, text), field(`Link ${i + 1} (optional)`, link), warn);
    }));
}

export function termList(offer, saver) {
  const list = h('ol', { class: 'terms' });
  const draw = (focus) => {
    fill(list, offer.terms.map((term, i) => {
      const [, label] = TERMS.find(([id]) => id === term.id);
      const move = (by, word) => button(word, () => {
        offer.terms.splice(i + by, 0, ...offer.terms.splice(i, 1));
        saver.touch();
        draw(`${word} ${label}`);
      }, '', { 'aria-label': `${word} ${label}`, disabled: i + by < 0 || i + by >= offer.terms.length });
      const box = h('input', {
        type: 'checkbox', checked: term.on,
        onchange: () => {
          term.on = box.checked;
          saver.touch();
        },
      });
      return h('li', null, h('label', { class: 'check' }, box, ` ${label}`), h('span', { class: 'row' }, move(-1, 'Up'), move(1, 'Down')));
    }));
    if (focus) list.querySelector(`[aria-label="${focus}"]:not([disabled])`)?.focus();
  };
  draw();
  return h('section', { class: 'card' }, h('h2', null, 'Other terms you would value'),
    h('p', { class: 'hint' }, 'Tick what matters and put the most important first.'), list);
}
