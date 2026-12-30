import { blankOffer } from './state.js';

export function sample(now) {
  const tag = { updatedAt: now, sample: true };
  const offer = blankOffer();
  Object.assign(offer, {
    company: 'Example Labs', role: 'Data engineer', recruiter: 'Priya', currency: 'USD', offered: '105000',
    low: '100000', high: '120000', walkaway: '102000',
    proofs: [{ text: 'I cut a nightly report job from 3 hours to 20 minutes', link: '' }, { text: 'I moved 40 pipelines with no data loss', link: '' }, { text: '', link: '' }],
  });
  offer.terms = offer.terms.map((t) => ({ ...t, on: ['signing', 'review', 'leave'].includes(t.id) }));
  return { offers: [{ ...offer, ...tag }], drafts: [], marks: [], calls: [] };
}
