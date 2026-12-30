import { describe, it, expect } from 'vitest';
import { position, reading, defaultAnchor } from '../../src/rules/numbers.js';
import { callScript, email, scriptText, chosenTerms } from '../../src/rules/script.js';
import { TONES } from '../../src/rules/words.js';

const offer = (extra) => ({
  company: 'Acme', role: 'Analyst', recruiter: 'Sam', currency: '', period: 'year', offered: '105000', low: '100000', high: '120000',
  anchor: '', walkaway: '90000', tone: 'Warm', process: false, noNumberYet: false, proofs: [{ text: 'I saved 4 hours a week', link: '' }],
  terms: [{ id: 'leave', on: true }, { id: 'signing', on: true }], ...extra,
});
const all = (o) => {
  const p = position(o);
  const m = email(o, p);
  return `${reading(p, '').join('\n')}\n${scriptText(callScript(o, p))}\n${m.subject}\n${m.body}`;
};

describe('the worked examples', () => {
  it('band 100,000 to 120,000 anchors at 115,000', () => {
    expect(defaultAnchor(100000, 120000)).toBe(115000);
    expect(position(offer()).anchor).toBe(115000);
  });
  it('an offer of 105,000 leaves a gap of 10,000, or 9.5%', () => {
    expect(reading(position(offer()), '')).toEqual(['Your anchor is 10,000 above the offer, or 9.5% of the offer.']);
  });
  it('an offer at the anchor asks for the top term, not more base', () => {
    const o = offer({ offered: '115000' });
    expect(chosenTerms(o)[0][0]).toBe('leave');
    const ask = callScript(o, position(o)).find((c) => c.title === 'Your ask').text;
    expect(ask).toContain('some extra leave');
    expect(ask).not.toContain('115,000');
    expect(reading(position(o), '')[0]).toContain('Base pay is already strong');
  });
  it('98,000 is below the band', () => {
    expect(reading(position(offer({ offered: '98000' })), '')).toEqual(['This is below the range you researched.']);
  });
  it('a walk-away of 108,000 is read first and appears nowhere', () => {
    for (const tone of TONES) {
      const o = offer({ walkaway: '108000', tone });
      expect(reading(position(o), '')[0]).toContain('below the figure you said you need');
      expect(all(o)).not.toMatch(/108,?000/);
    }
  });
  it('a band upside down is refused, naming both fields', () => {
    expect(position(offer({ low: '120000', high: '100000' })).error).toBe('Band low is above Band high. Check both fields.');
  });
  it('never claims another offer when the switch is off', () => {
    for (const tone of TONES) {
      for (const offered of ['98000', '105000', '115000']) {
        expect(all(offer({ tone, offered }))).not.toMatch(/another offer|other offer|another process/i);
      }
      expect(all(offer({ tone, process: true }))).toContain('I do have another process underway');
      expect(all(offer({ tone, process: true }))).not.toMatch(/another offer|other offer/i);
    }
  });
});
