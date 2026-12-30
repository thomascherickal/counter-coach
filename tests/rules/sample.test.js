import { describe, it, expect } from 'vitest';
import { app } from '../../src/app/app.js';
import { clean } from '../../src/core/validate.js';
import { CARDS } from '../../src/rules/cards.js';
import { session } from '../../src/rules/deck.js';

const now = new Date(2027, 0, 15, 10).getTime();
const data = app.sample(now);

describe('the sample data', () => {
  it('keeps one offer, adds ten card ratings, and leaves the one-record collections empty', () => {
    expect(Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v.length]))).toEqual({ offers: 1, drafts: 0, marks: 10, calls: 0 });
  });
  it('is valid, marked as sample and has unique ids', () => {
    for (const [name, spec] of Object.entries(app.collections)) {
      expect(new Set(data[name].map((r) => r.id)).size).toBe(data[name].length);
      for (const r of data[name]) {
        expect(clean(r, spec)).toEqual(r);
        expect(r.sample).toBe(true);
      }
    }
  });
  it('rates ten different cards, both ways, so practice starts with Shaky ones', () => {
    for (const m of data.marks) expect(CARDS.some((c) => c.id === m.id)).toBe(true);
    expect(new Set(data.marks.map((m) => m.rating))).toEqual(new Set(['Smooth', 'Shaky']));
    const queue = session(CARDS, data.marks, now);
    expect(queue).toHaveLength(21);
    expect(queue.slice(0, 4).map((c) => c.id)).toEqual(['band', 'current', 'number', 'equity']);
  });
});
