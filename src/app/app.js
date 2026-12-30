import { sample } from './sample.js';
import { numbersScreen } from './numbers-screen.js';
import { scriptScreen } from './script-screen.js';
import { callScreen } from './call-screen.js';
import { emailScreen } from './email-screen.js';
import { practiceScreen } from './practice.js';
import { afterScreen } from './after.js';
import { TONES, TERMS } from '../rules/words.js';
import { figure, defaultAnchor, money } from '../rules/numbers.js';
import { CARDS } from '../rules/cards.js';

const cash = (o, key) => money(figure(o[key]), o.currency);
const offerCard = (o) => ({ title: `${o.role} at ${o.company}`, lines: [`Recruiter: ${o.recruiter}`, `Offered ${cash(o, 'offered')} a ${o.period}. Band ${cash(o, 'low')} to ${cash(o, 'high')}. Walk-away ${cash(o, 'walkaway')}.`,
  `Left blank, your anchor is ${money(defaultAnchor(figure(o.low), figure(o.high)), o.currency)}.`, // ponytail: the sample offer leaves its anchor blank
  `Results: ${o.proofs.map((p) => p.text).filter(Boolean).join('; ')}.`],
tags: TERMS.filter(([id]) => o.terms.find((t) => t.id === id).on).map(([, name]) => name) });
const markCard = (m) => ({ title: CARDS.find((c) => c.id === m.id).front, lines: [`Rated ${new Date(m.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`, CARDS.find((c) => c.id === m.id).why] });
/** The Sample Data tab: the offer by company, practice ratings by how they went. Drafts and call logs start empty. */
const sampleView = {
  sections: [
    { collection: 'offers', title: 'Offer', groupBy: (r) => r.company, item: offerCard },
    { collection: 'marks', title: 'Card ratings', groupBy: (r) => r.rating, item: markCard },
  ],
};

const common = { id: 'str', updatedAt: 'num', sample: { opt: 'bool' } };
const offer = {
  ...common, company: 'str', role: 'str', recruiter: 'str', currency: 'str', period: { oneOf: ['year', 'month'] },
  offered: 'str', noNumberYet: 'bool', low: 'str', high: 'str', anchor: 'str', walkaway: 'str', process: 'bool',
  tone: { oneOf: TONES }, proofs: { list: { text: 'str', link: 'str' } }, terms: { list: { id: 'str', on: 'bool' } },
};

export const app = {
  slug: 'counter-coach',
  name: 'Counter Coach',
  about: 'Turn your own numbers into a negotiation call script and an email, then rehearse the replies. It goes with Chapter 8 of RECRUITED. General guidance, not legal or financial advice.',
  defaults: {},
  settingsSpec: {},
  collections: {
    offers: offer,
    drafts: { ...common, subject: 'str', body: 'str', base: 'str' },
    marks: { ...common, rating: { oneOf: ['Smooth', 'Shaky'] }, at: 'num' },
    calls: { ...common, offered: 'str', agreed: 'str', written: { list: 'str' } },
  },
  labels: { offers: 'offers', drafts: 'edited emails', marks: 'card ratings', calls: 'call logs' },
  sample,
  sampleView,
  explain: {
    what: "Counter Coach turns your own numbers into a calm negotiation call script and an email, then lets you rehearse the replies. It writes only what you typed, never claims you have another offer, and shows missing details as brackets. General guidance, not legal or financial advice.",
    steps: [
      "Open Numbers and enter the offer, the band you researched, your walk-away figure and up to three results.",
      "Read your position: where the offer sits against the band.",
      "Open Script for the call and Email for the written version.",
      "Open Practice and rehearse the replies to common pushbacks.",
      "After the call, open After the call and tick each term as it arrives in writing.",
    ],
    preview: "script",
  },
  ai: {
    queries: [
      "Help me open the negotiation call in a calm, friendly way.",
      "What should I say if the recruiter asks for my number first?",
      "Write a short email asking for a higher base salary.",
      "How do I respond when they say the budget is fixed?",
      "Which parts of an offer can I negotiate besides salary?",
      "Rehearse with me: play the recruiter and push back on my ask.",
      "How do I use a competing offer without sounding like a threat?",
      "What is a reasonable counter for my numbers, and why?",
      "How do I ask for time to decide without losing the offer?",
      "Write a gracious acceptance email once we agree.",
    ],
  },
  routes: [
    { path: '', label: 'Numbers', render: numbersScreen },
    { path: 'script', label: 'Script', render: scriptScreen },
    { path: 'email', label: 'Email', render: emailScreen },
    { path: 'practice', label: 'Practice', render: practiceScreen },
    { path: 'after', label: 'After the call', render: afterScreen },
    { path: 'call', render: callScreen },
  ],
};
