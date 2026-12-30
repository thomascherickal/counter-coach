import { describe, it, expect, afterEach, vi } from 'vitest';
import { start, $, $$, settle } from './helpers.js';

afterEach(() => vi.useRealTimers());

describe('the Sample Data tab', () => {
  it('shows the offer by company and every rating by how it went, then adds them all', async () => {
    const ctx = await start('sample-data');
    expect($$('main h2').map((h) => h.textContent)).toEqual(['Offer (1)', 'Card ratings (10)']);
    expect($$('main h3').map((h) => h.textContent)).toEqual(['Example Labs (1)', 'Shaky (4)', 'Smooth (6)']);
    expect($$('.sample-card')).toHaveLength(11);
    const offer = $('.sample-card');
    expect(offer.querySelector('h4').textContent).toBe('Data engineer at Example Labs');
    expect(offer.textContent).toContain('Offered USD 105,000 a year. Band USD 100,000 to USD 120,000. Walk-away USD 102,000.');
    expect(offer.textContent).toContain('Left blank, your anchor is USD 115,000.');
    expect(offer.textContent).toContain('Results: I cut a nightly report job from 3 hours to 20 minutes; I moved 40 pipelines with no data loss.');
    expect([...offer.querySelectorAll('.chip')].map((c) => c.textContent)).toEqual(['Signing bonus', 'Six-month pay review', 'Extra leave']);
    const band = $$('.sample-card').find((c) => c.querySelector('h4').textContent === 'The band is fixed.');
    expect(band.closest('.sample-group').querySelector('h3').textContent).toBe('Shaky (4)');
    expect(band.textContent).toContain('Rated 14 Jan 2027');
    expect(band.textContent).toContain('It accepts the limit and moves to something that can still change.');
    $('#sample-add-all').click();
    await settle();
    expect(ctx.store.data.offers).toHaveLength(1);
    expect(ctx.store.data.marks).toHaveLength(10);
  });
});
