import { money, asksForBase } from './numbers.js';
import { WORDS, TERMS, PROCESS, PAUSE } from './words.js';

const or = (value, bracket) => value.trim() || `[${bracket}]`;
const names = (offer) => ({ company: or(offer.company, 'company'), role: or(offer.role, 'role'), recruiter: or(offer.recruiter, 'recruiter name') });
const sentence = (text) => text.trim().replace(/[.!?]+$/, '');

export function proofs(offer) {
  const typed = offer.proofs.filter((p) => p.text.trim()).slice(0, 3)
    .map((p) => (p.link.trim() ? `${sentence(p.text)} (${p.link.trim()})` : sentence(p.text)));
  return typed.length ? typed : ['[one result with a number]'];
}

export const chosenTerms = (offer) =>
  offer.terms.filter((t) => t.on).map((t) => TERMS.find(([id]) => id === t.id)).filter(Boolean);

/** The call, card by card. `p` comes from position(); the walk-away figure is never read here. */
export function callScript(offer, p) {
  const w = WORDS[offer.tone];
  const who = names(offer);
  const terms = chosenTerms(offer);
  const spoken = proofs(offer).slice(0, 2).join('; and ');
  const reasons = w.because(spoken);
  const cards = [{ title: 'Thank them', text: w.thanks(who) }];
  let fallbacks = terms;
  if (p.offered === null) cards.push({ title: 'Ask about scope', text: `${w.scope()} ${w.context(spoken)}` });
  else if (asksForBase(p)) cards.push({ title: 'Your ask', text: `${w.ask(money(p.anchor, offer.currency), offer.period)} ${reasons}` });
  else {
    const [first, ...rest] = terms;
    cards.push({ title: 'Your ask', text: `${w.other(first ? first[2] : '[one other term you want]')} ${reasons}` });
    fallbacks = rest;
  }
  if (offer.process) cards.push({ title: 'Timing', text: PROCESS });
  cards.push({ title: 'Pause', text: PAUSE, pause: true });
  cards.push(...fallbacks.map(([, label, phrase]) => ({ title: `If not: ${label}`, text: w.fallback(phrase) })));
  cards.push({ title: 'Close', text: w.close() });
  return cards;
}

export function email(offer, p) {
  const w = WORDS[offer.tone];
  const who = names(offer);
  const [first] = chosenTerms(offer);
  const reasons = proofs(offer).slice(0, 2).map((proof) => `- ${proof}`).join('\n');
  let ask;
  if (p.offered === null) ask = w.scope();
  else if (asksForBase(p)) ask = w.ask(money(p.anchor, offer.currency), offer.period);
  else ask = w.other(first ? first[2] : '[one other term you want]');
  const body = [w.hello(who), '', w.intro(who), '', ask, '', reasons, ...(offer.process ? ['', PROCESS] : []), '', w.bye, '[your name]'].join('\n');
  return { subject: `${who.role} offer at ${who.company}`, body };
}

export const scriptText = (cards) => cards.map((c) => `${c.title}\n${c.text}`).join('\n\n');
export const hasBrackets = (text) => /\[[^\]\n]+\]/.test(text);
export const wordCount = (text) => text.split(/\s+/).filter(Boolean).length;
export const mailto = ({ subject, body }) => `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
