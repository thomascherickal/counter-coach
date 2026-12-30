/** Fixed wording for three tones. Tone changes words, never numbers. */
export const TONES = ['Warm', 'Plain', 'Formal'];

export const TERMS = [
  ['signing', 'Signing bonus', 'a signing bonus'],
  ['review', 'Six-month pay review', 'a pay review at six months'],
  ['leave', 'Extra leave', 'some extra leave'],
  ['title', 'Better title', 'a title that matches the scope'],
  ['remote', 'Remote days', 'agreed remote days'],
  ['start', 'Start date', 'a start date that works for both of us'],
  ['learning', 'Learning budget', 'a learning budget'],
];

export const PROCESS = 'I do have another process underway, and I want to be open with you about timing.';
export const PAUSE = 'Stop talking. Count to ten in your head. Let them speak first.';

export const WORDS = {
  Warm: {
    thanks: (o) => `Thank you so much, ${o.recruiter}. I am really pleased, and I can see myself doing great work as ${o.role} at ${o.company}.`,
    scope: () => 'Before we talk figures, could you tell me more about the scope of the role and the band you have in mind for it?',
    context: (proof) => `So you know what I would bring: ${proof}.`,
    because: (proof) => `I say that because of the work I bring: ${proof}.`,
    ask: (amount, per) => `Based on my research, I was hoping for a base of ${amount} a ${per}. Is there room to get there?`,
    other: (term) => `I am very happy with the base. Could we look at ${term}?`,
    fallback: (term) => `I understand. In that case, could we look at ${term}?`,
    close: () => 'This has been lovely, thank you. Could you send me everything we agreed in writing? I will wait for it before I resign from anything.',
    hello: (o) => `Hi ${o.recruiter},`,
    intro: (o) => `Thank you for the offer for the ${o.role} role at ${o.company}. I am excited about it.`,
    bye: 'Warm regards,',
  },
  Plain: {
    thanks: (o) => `Thank you, ${o.recruiter}. I am interested in the ${o.role} role at ${o.company}.`,
    scope: () => 'Can you tell me the scope of the role and the band for it?',
    context: (proof) => `For context: ${proof}.`,
    because: (proof) => `My reason: ${proof}.`,
    ask: (amount, per) => `I am looking for a base of ${amount} a ${per}. Can you do that?`,
    other: (term) => `The base works. Can we add ${term}?`,
    fallback: (term) => `Understood. Can we add ${term}?`,
    close: () => 'Please send every agreed term in writing. I will not resign from anything until I have it.',
    hello: (o) => `Hi ${o.recruiter},`,
    intro: (o) => `Thanks for the offer for the ${o.role} role at ${o.company}. I am interested.`,
    bye: 'Thanks,',
  },
  Formal: {
    thanks: (o) => `Thank you, ${o.recruiter}. I appreciate the offer and I am keen to discuss the ${o.role} position at ${o.company}.`,
    scope: () => 'Before discussing figures, may I ask about the scope of the position and the band assigned to it?',
    context: (proof) => `For context, my record includes the following: ${proof}.`,
    because: (proof) => `This reflects my record, for example: ${proof}.`,
    ask: (amount, per) => `Having researched the market, I would ask for a base salary of ${amount} a ${per}. Would that be possible?`,
    other: (term) => `The base salary is satisfactory. Might we discuss ${term}?`,
    fallback: (term) => `I understand. Might we instead discuss ${term}?`,
    close: () => 'Would you kindly confirm every agreed term in writing? I shall wait for it before resigning from any position.',
    hello: (o) => `Dear ${o.recruiter},`,
    intro: (o) => `Thank you for offering me the ${o.role} position at ${o.company}.`,
    bye: 'Yours sincerely,',
  },
};
