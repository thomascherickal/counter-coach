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
  routes: [
    { path: '', label: 'Numbers', render: numbersScreen },
    { path: 'script', label: 'Script', render: scriptScreen },
    { path: 'email', label: 'Email', render: emailScreen },
    { path: 'practice', label: 'Practice', render: practiceScreen },
    { path: 'after', label: 'After the call', render: afterScreen },
    { path: 'call', render: callScreen },
  ],
};
