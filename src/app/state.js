import { TERMS } from '../rules/words.js';

export const blankOffer = () => ({
  id: 'offer', company: '', role: '', recruiter: '', currency: '', period: 'year', offered: '', noNumberYet: false,
  low: '', high: '', anchor: '', walkaway: '', process: false, tone: 'Warm',
  proofs: [0, 1, 2].map(() => ({ text: '', link: '' })), terms: TERMS.map(([id]) => ({ id, on: false })),
});

export const offerOf = (ctx) => ctx.store.data.offers[0] ?? blankOffer();

/** Writes the one offer record. Editing sample data makes it the person's own. */
export const saveRecord = (ctx, collection, record) => ctx.store.update((d) => {
  d[collection] = [...d[collection].filter((r) => r.id !== record.id), { ...record, sample: false, updatedAt: ctx.now() }];
});

export const saveOffer = (ctx, offer) => saveRecord(ctx, 'offers', offer);
