import { describe, it, expect } from 'vitest';
import { figure, position, reading, money } from '../../src/rules/numbers.js';
import { callScript, email, proofs, hasBrackets, wordCount, mailto, chosenTerms } from '../../src/rules/script.js';
import { TONES } from '../../src/rules/words.js';
import { CARDS, QUICK } from '../../src/rules/cards.js';
import { session, nextQueue, resting, fillIn } from '../../src/rules/deck.js';

const offer = (extra) => ({
  company: '', role: '', recruiter: '', currency: 'EUR', period: 'month', offered: '', low: '10', high: '20', anchor: '25',
  walkaway: '12', tone: 'Plain', process: false, noNumberYet: true, proofs: [], terms: [], ...extra,
});

describe('numbers', () => {
  it('reads only real positive figures', () => {
    expect([figure('1,000.5'), figure(' 2 000'), figure('0'), figure('-1'), figure('abc'), figure(undefined)]).toEqual([1000.5, 2000, null, null, null, null]);
    expect(money(1500, 'EUR')).toBe('EUR 1,500');
  });
  it('names what is missing', () => {
    expect(position({ offered: '', low: '', high: '', walkaway: '' }).error).toBe('Fill in: Offered base, Band low, Band high, Walk-away figure.');
  });
  it('handles no number from them and a high anchor', () => {
    const lines = reading(position(offer()), 'EUR');
    expect(lines[0]).toContain('No number from them yet');
    expect(lines[1]).toContain('above the top of the band');
  });
});

describe('script and email', () => {
  it('asks about scope first and shows brackets for what is missing', () => {
    for (const tone of TONES) {
      const o = offer({ tone, process: true });
      const cards = callScript(o, position(o));
      expect(cards.map((c) => c.title)).toEqual(['Thank them', 'Ask about scope', 'Timing', 'Pause', 'Close']);
      const mail = email(o, position(o));
      expect(hasBrackets(mail.body)).toBe(true);
      expect(mail.subject).toBe('[role] offer at [company]');
      expect(wordCount(mail.body)).toBeLessThan(180);
    }
  });
  it('keeps the email under 180 words with everything filled in', () => {
    for (const tone of TONES) {
      const o = offer({ tone, noNumberYet: false, offered: '15', process: true, proofs: [1, 2].map(() => ({ text: 'word '.repeat(25), link: 'https://example.com' })) });
      expect(wordCount(email(o, position(o)).body)).toBeLessThan(180);
    }
  });
  it('uses three proofs at most, and never repeats the first request as a fallback', () => {
    expect(proofs({ proofs: [1, 2, 3, 4].map((n) => ({ text: `${n}`, link: '' })) })).toEqual(['1', '2', '3']);
    const o = offer({ noNumberYet: false, offered: '30', terms: [{ id: 'leave', on: true }, { id: 'title', on: true }] });
    expect(callScript(o, position(o)).filter((c) => c.title.startsWith('If not')).map((c) => c.title)).toEqual(['If not: Better title']);
  });
  it('reads aloud as one reason, and never says "that" about a question', () => {
    const two = [{ text: 'I did 1', link: '' }, { text: 'I did 2', link: '' }];
    const ask = offer({ noNumberYet: false, offered: '15', tone: 'Warm', proofs: two });
    expect(callScript(ask, position(ask))[1].text).toContain('work I bring: I did 1; and I did 2.');
    const scope = offer({ tone: 'Warm', proofs: two });
    expect(callScript(scope, position(scope))[1].text).toContain('So you know what I would bring: I did 1; and I did 2.');
  });
  it('climbs the ladder one term at a time', () => {
    const o = offer({ noNumberYet: false, offered: '30', terms: [{ id: 'remote', on: true }, { id: 'nope', on: true }, { id: 'title', on: true }, { id: 'leave', on: false }] });
    expect(chosenTerms(o)).toHaveLength(2);
    expect(callScript(o, position(o)).map((c) => c.title)).toContain('If not: Better title');
    expect(callScript(offer({ noNumberYet: false, offered: '30' }), position(offer({ noNumberYet: false, offered: '30' }))).map((c) => c.text).join()).toContain('[one other term you want]');
    expect(email(o, position(o)).body).toContain('agreed remote days');
    const bare = offer({ noNumberYet: false, offered: '30' });
    expect(email(bare, position(bare)).body).toContain('[one other term you want]');
  });
  it('tidies proofs and builds a mail link', () => {
    expect(proofs({ proofs: [{ text: 'Did 3 things.', link: ' u ' }, { text: ' ', link: '' }] })).toEqual(['Did 3 things (u)']);
    expect(mailto({ subject: 'a b', body: 'c&d' })).toBe('mailto:?subject=a%20b&body=c%26d');
  });
});

describe('practice deck', () => {
  it('has 24 cards with short replies and five quick ones', () => {
    expect(CARDS).toHaveLength(24);
    for (const c of CARDS) expect(wordCount(c.back), c.id).toBeLessThanOrEqual(45);
    expect(QUICK).toEqual(['band', 'best', 'deadline', 'current', 'silence']);
    expect(fillIn('{a} and {a}', { a: 'x' })).toBe('x and x');
  });
  it('puts shaky first, rests smooth for three days and repeats shaky after three', () => {
    const day = (n) => new Date(2027, 0, n, 12).getTime();
    const cards = ['a', 'b', 'c', 'd', 'e'].map((id) => ({ id }));
    const marks = [{ id: 'a', rating: 'Smooth', at: day(1) }, { id: 'c', rating: 'Shaky', at: day(1) }];
    expect(session(cards, marks, day(3)).map((c) => c.id)).toEqual(['c', 'b', 'd', 'e']);
    expect(session(cards, marks, day(4)).map((c) => c.id)).toEqual(['c', 'b', 'd', 'e', 'a']);
    expect(resting(undefined, day(1))).toBe(false);
    expect(nextQueue(cards, 'Shaky').map((c) => c.id)).toEqual(['b', 'c', 'd', 'a', 'e']);
    expect(nextQueue(cards, 'Smooth')).toHaveLength(4);
  });
});
