/** Every figure is typed by the person. Blank or non-numbers are null. */
export function figure(text) {
  const clean = String(text ?? '').replace(/[,\s]/g, '');
  return /^\d+(\.\d+)?$/.test(clean) && Number(clean) > 0 ? Number(clean) : null;
}

export const defaultAnchor = (low, high) => low + 0.75 * (high - low);

export const money = (amount, currency) =>
  `${currency ? `${currency} ` : ''}${new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(amount)}`;

const NAMES = { offered: 'Offered base', low: 'Band low', high: 'Band high', walkaway: 'Walk-away figure' };

/** Returns {error} naming the fields, or the numbers the script may use. */
export function position(offer) {
  const n = Object.fromEntries(['offered', 'low', 'high', 'walkaway', 'anchor'].map((k) => [k, figure(offer[k])]));
  const needed = Object.keys(NAMES).filter((k) => !(k === 'offered' && offer.noNumberYet));
  const missing = needed.filter((k) => n[k] === null).map((k) => NAMES[k]);
  if (missing.length) return { error: `Fill in: ${missing.join(', ')}.` };
  if (n.low > n.high) return { error: 'Band low is above Band high. Check both fields.' };
  if (offer.noNumberYet) n.offered = null;
  return { ...n, anchor: n.anchor ?? defaultAnchor(n.low, n.high) };
}

export const asksForBase = (p) => p.offered === null || p.offered < p.anchor;

export function gap(p) {
  const amount = p.anchor - p.offered;
  return { amount, percent: Math.round((amount / p.offered) * 1000) / 10 };
}

/** The plain lines shown before any words. The walk-away line always comes first. */
export function reading(p, currency) {
  const lines = [];
  if (p.offered === null) lines.push('No number from them yet. Ask about the scope and the band before you name a figure.');
  else {
    if (p.offered < p.walkaway) lines.push('This is below the figure you said you need. Decide now what you will do if it does not move.');
    if (p.offered >= p.anchor) lines.push('Base pay is already strong. Ask about the other terms instead.');
    else if (p.offered < p.low) lines.push('This is below the range you researched.');
    else {
      const g = gap(p);
      lines.push(`Your anchor is ${money(g.amount, currency)} above the offer, or ${g.percent}% of the offer.`);
    }
  }
  if (p.anchor > p.high) lines.push('Your anchor is above the top of the band. That is allowed, but it needs a stronger reason.');
  return lines;
}
