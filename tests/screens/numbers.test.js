import { describe, it, expect, vi, afterEach } from 'vitest';
import { $, $$, byText, click, labelled, type, settle, start, go } from './helpers.js';

afterEach(() => vi.useRealTimers());
const box = (name) => $$('label').find((l) => l.textContent.trim() === name).querySelector('input');
const saved = (ctx) => ctx.store.data.offers[0];

describe('numbers', () => {
  it('saves what is typed, shows the default anchor and resets it', async () => {
    const ctx = await start();
    expect($('main').textContent).toContain('three quarters of the way');
    type(labelled('Band low'), '100000');
    type(labelled('Band high'), '120000');
    expect($('main').textContent).toContain('your anchor is 115,000');
    type(labelled('Your anchor'), '118000');
    click('Reset anchor');
    type(labelled('Currency'), 'INR');
    type(labelled('Salary period'), 'month', 'change');
    type(labelled('Tone'), 'Formal', 'change');
    box('They have not named a number yet').click();
    box('I have another process underway').click();
    type(labelled('Proof 1'), 'I fixed the build');
    expect($('.warn-text').textContent).toContain('no number');
    type(labelled('Link 1'), 'https://example.com');
    type(labelled('Proof 1'), 'I fixed 3 builds');
    expect($('.warn-text').textContent).toBe('');
    click('See my script');
    await settle();
    expect(saved(ctx)).toMatchObject({ anchor: '', currency: 'INR', period: 'month', tone: 'Formal', noNumberYet: true, process: true });
    expect(saved(ctx).proofs[0].link).toBe('https://example.com');
  });
  it('orders and ticks terms, keeping focus on the moved row', async () => {
    const ctx = await start('', { sample: true });
    const down = () => $('[aria-label="Down Signing bonus"]');
    down().click();
    expect(document.activeElement).toBe(down());
    $('[aria-label="Up Signing bonus"]').click();
    down().click();
    box('Better title').click();
    go(ctx, 'script');
    await settle();
    expect(saved(ctx).terms[1].id).toBe('signing');
    expect(saved(ctx).terms.find((t) => t.id === 'title').on).toBe(true);
    expect(saved(ctx).sample).toBe(false);
  });
  it('loads sample data from the home screen', async () => {
    const ctx = await start();
    byText('Try sample data').click();
    await settle();
    expect(saved(ctx).company).toBe('Example Labs');
  });
});
