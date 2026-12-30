const dayNumber = (at) => {
  const d = new Date(at);
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
};

export const resting = (mark, now) => mark?.rating === 'Smooth' && dayNumber(now) - dayNumber(mark.at) < 3;

/** Shaky cards first, then new ones, then Smooth cards that have waited three days. */
export function session(cards, marks, now) {
  const mark = new Map(marks.map((m) => [m.id, m]));
  const rank = (card) => ({ Shaky: 0, Smooth: 2 })[mark.get(card.id)?.rating] ?? 1;
  return cards.filter((card) => !resting(mark.get(card.id), now)).sort((a, b) => rank(a) - rank(b));
}

/** After rating the first card: a Shaky one comes back after at least three others. */
export function nextQueue(queue, rating) {
  const [card, ...rest] = queue;
  if (rating === 'Shaky') rest.splice(3, 0, card);
  return rest;
}

export const fillIn = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key]);
