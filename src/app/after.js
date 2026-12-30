import { h, fill, field } from '../core/dom.js';
import { autosaver } from '../ui/autosave.js';
import { saveRecord } from './state.js';

export const WRITTEN = ['Title', 'Salary', 'Bonus', 'Equity', 'Start date', 'Location', 'Notice period'];

export function afterScreen(ctx) {
  const call = structuredClone(ctx.store.data.calls[0] ?? { id: 'call', offered: '', agreed: '', written: [] });
  const saver = autosaver(ctx, () => saveRecord(ctx, 'calls', call));
  const text = (key, label) => {
    const el = h('textarea', { rows: 3, value: call[key] });
    el.addEventListener('input', () => {
      call[key] = el.value;
      saver.touch();
    });
    return field(label, el);
  };
  const status = h('p', { class: 'note', role: 'status' });
  const tally = () => {
    const left = WRITTEN.length - call.written.length;
    status.textContent = left ? `${left} still to get in writing. Do not resign yet.` : 'Everything is in writing.';
    status.className = `note ${left ? 'warn' : 'good'}`;
  };
  const rows = WRITTEN.map((term) => h('li', null, h('label', { class: 'check' }, h('input', {
    type: 'checkbox', checked: call.written.includes(term),
    onchange: (e) => {
      call.written = WRITTEN.filter((t) => (t === term ? e.target.checked : call.written.includes(t)));
      tally();
      saver.touch();
    },
  }), ` ${term} in writing?`)));
  tally();
  return [
    h('h1', null, 'After the call'),
    h('section', { class: 'card' }, text('offered', 'What was offered'), text('agreed', 'What was agreed')),
    h('section', { class: 'card' }, h('h2', null, 'Get it in writing'), h('ul', { class: 'terms' }, rows), status),
    h('p', { class: 'hint' }, 'General guidance, not legal or financial advice.'),
  ];
}
