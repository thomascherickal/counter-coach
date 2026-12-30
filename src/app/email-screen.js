import { h, field, button } from '../core/dom.js';
import { autosaver } from '../ui/autosave.js';
import { position } from '../rules/numbers.js';
import { email, mailto, wordCount } from '../rules/script.js';
import { offerOf, saveRecord } from './state.js';
import { copyAndWarn, stop } from './script-screen.js';

export function emailScreen(ctx) {
  const offer = offerOf(ctx);
  const p = position(offer);
  if (p.error) return stop('Email', p.error);
  const made = email(offer, p);
  const base = `${made.subject}\n${made.body}`;
  const saved = ctx.store.data.drafts[0];
  let draft = { id: 'email', base, ...(saved ? { subject: saved.subject, body: saved.body, base: saved.base } : made) };
  const saver = autosaver(ctx, () => saveRecord(ctx, 'drafts', draft));
  const subject = h('input', { value: draft.subject, maxlength: 150 });
  const body = h('textarea', { rows: 16, value: draft.body });
  const open = h('a', { class: 'btn', href: mailto(draft) }, 'Open in my email app');
  const count = h('p', { class: 'hint' });
  const refresh = () => {
    open.href = mailto(draft);
    count.textContent = `${wordCount(draft.body)} words. Keep it under 180.`;
  };
  const edit = () => {
    draft = { ...draft, subject: subject.value, body: body.value };
    refresh();
    saver.touch();
  };
  subject.addEventListener('input', edit);
  body.addEventListener('input', edit);
  const rebuild = async () => {
    await ctx.store.update((d) => { d.drafts = []; });
    ctx.rerender();
  };
  refresh();
  return [
    h('h1', null, 'Email'),
    saved && saved.base !== base && h('div', { class: 'note warn' }, h('p', null, 'Your numbers have changed since you edited this email.'),
      button('Rebuild from my numbers (replaces your edits)', rebuild)),
    h('section', { class: 'card' }, field('Subject', subject), field('Body', body), count,
      h('div', { class: 'row' }, button('Copy', () => copyAndWarn(ctx, `Subject: ${draft.subject}\n\n${draft.body}`), 'primary'), open)),
    h('p', { class: 'hint' }, 'The app never sends anything. General guidance, not legal or financial advice.'),
  ];
}
