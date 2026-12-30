import { describe, it, expect, vi, afterEach } from 'vitest';
import { $, $$, click, labelled, type, settle, start, go } from './helpers.js';

afterEach(() => vi.useRealTimers());
const press = async (label) => {
  click(label);
  await settle();
};
const toasts = () => $('.toasts').textContent;
const key = (name) => document.dispatchEvent(new KeyboardEvent('keydown', { key: name }));
const stage = () => $('.stage').textContent;

describe('script, call mode and email', () => {
  it('refuses without figures on all three', async () => {
    const ctx = await start('script');
    for (const path of ['script', 'call', 'email']) {
      go(ctx, path);
      expect($('[role=alert]').textContent).toContain('Fill in: Offered base');
    }
  });
  it('shows, copies and prints the script', async () => {
    const ctx = await start('script', { sample: true });
    expect($('main').textContent).toContain('Your anchor is USD 10,000');
    await press('Copy script');
    expect(toasts()).toContain('Copying is blocked');
    vi.stubGlobal('navigator', { clipboard: { writeText: async () => {} } });
    await press('Copy script');
    expect(toasts()).toContain('Copied.');
    ctx.win.print = vi.fn();
    click('Print');
    expect(ctx.win.print).toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
  it('steps through call mode by button, key and swipe, holding the screen awake', async () => {
    const release = vi.fn();
    const request = vi.fn(async () => ({ release }));
    const ctx = await start('', { sample: true });
    Object.defineProperty(ctx.win.navigator, 'wakeLock', { value: { request }, configurable: true });
    go(ctx, 'call');
    expect(request).toHaveBeenCalledWith('screen');
    click('Back');
    expect(stage()).toContain('1 of');
    click('Next');
    key('ArrowRight');
    key('ArrowLeft');
    key('a');
    expect(stage()).toContain('2 of');
    const swipe = (from, to) => {
      $('.stage').dispatchEvent(new MouseEvent('pointerdown', { clientX: from }));
      $('.stage').dispatchEvent(new MouseEvent('pointerup', { clientX: to }));
    };
    swipe(200, 100);
    expect(stage()).toContain('3 of');
    swipe(100, 200);
    swipe(100, 110);
    $('.stage').dispatchEvent(new MouseEvent('pointerup', { clientX: 500 }));
    expect(stage()).toContain('2 of');
    go(ctx, 'script');
    await settle();
    expect(release).toHaveBeenCalled();
    delete ctx.win.navigator.wakeLock;
  });
  it('shrugs off a refused wake lock', async () => {
    const ctx = await start('', { sample: true });
    Object.defineProperty(ctx.win.navigator, 'wakeLock', { value: { request: async () => { throw new Error('no'); } }, configurable: true });
    go(ctx, 'call');
    go(ctx, 'script');
    await settle();
    expect($('h1').textContent).toBe('Call script');
    delete ctx.win.navigator.wakeLock;
  });
  it('keeps email edits and offers a rebuild only when numbers change', async () => {
    const ctx = await start('email', { sample: true });
    vi.stubGlobal('navigator', { clipboard: { writeText: async () => {} } });
    await press('Copy');
    expect(toasts()).toContain('Fill in the [brackets]');
    vi.unstubAllGlobals();
    type(labelled('Subject'), 'Mine');
    type(labelled('Body'), 'My words');
    expect($('a[href^=mailto]').getAttribute('href')).toContain('subject=Mine&body=My%20words');
    go(ctx, 'script');
    await settle();
    go(ctx, 'email');
    expect(labelled('Body').value).toBe('My words');
    expect($$('main .note.warn')).toHaveLength(0);
    await ctx.store.update((d) => { d.offers[0].anchor = '118000'; });
    ctx.rerender();
    expect($('main .note.warn').textContent).toContain('numbers have changed');
    await press('Rebuild from my numbers (replaces your edits)');
    expect(labelled('Body').value).toContain('Hi Priya');
  });
});
