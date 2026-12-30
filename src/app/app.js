import { sample } from './sample.js';
import { numbersScreen } from './numbers-screen.js';
import { scriptScreen } from './script-screen.js';
import { callScreen } from './call-screen.js';
import { emailScreen } from './email-screen.js';
import { practiceScreen } from './practice.js';
import { afterScreen } from './after.js';
import { TONES } from '../rules/words.js';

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
