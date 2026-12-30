import { describe, it, expect, vi, afterEach } from 'vitest';
import { $, $$, click, labelled, type, settle, start, go } from './helpers.js';

afterEach(() => vi.useRealTimers());
const stage = () => $('.stage').textContent;
const press = async (label) => {
  click(label);
  await settle();
};

describe('practice and after', () => {
  it('turns, rates and finishes the quick set', async () => {
    const ctx = await start('practice/quick');
    expect(stage()).toContain('5 to go');
    expect(stage()).toContain('The band is fixed.');
    await press('Show a calm reply');
    expect(stage()).toContain('[one other term]');
    await press('Shaky');
    expect(ctx.store.data.marks).toEqual([expect.objectContaining({ id: 'band', rating: 'Shaky' })]);
    for (let i = 0; i < 6 && !stage().includes('Done for now'); i += 1) {
      await press('Show a calm reply');
      if (stage().includes('What are you earning now')) expect(stage()).toContain('check the local rules');
      await press('Smooth');
    }
    expect(stage()).toContain('Done for now');
  });
  it('fills replies with the numbers', async () => {
    const ctx = await start('', { sample: true });
    go(ctx, 'practice');
    expect(stage()).toContain('24 to go');
    await press('Show a calm reply');
    expect(stage()).toContain('a signing bonus');
  });
  it('lists what is still to get in writing', async () => {
    const ctx = await start('after');
    type(labelled('What was offered'), '105000');
    expect($('[role=status]').textContent).toContain('7 still to get in writing');
    const boxes = $$('input[type=checkbox]');
    boxes.forEach((b) => b.click());
    expect($('[role=status]').textContent).toBe('Everything is in writing.');
    boxes[0].click();
    go(ctx, 'script');
    await settle();
    expect(ctx.store.data.calls[0].offered).toBe('105000');
    expect(ctx.store.data.calls[0].written).toHaveLength(6);
    go(ctx, 'after');
    expect($$('input[type=checkbox]')[1].checked).toBe(true);
  });
});
