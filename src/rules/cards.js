const c = (id, front, back, why) => ({ id, front, back, why });

/** Recruiter replies and calm answers. {anchor}, {offer}, {role}, {company} and {term} are filled in. */
export const CARDS = [
  c('band', 'The band is fixed.', 'I understand the band has limits. Where in it does this offer sit, and could we look at {term}?', 'It accepts the limit and moves to something that can still change.'),
  c('best', 'This is our best offer.', 'Thank you for being clear. If base cannot move, is there room on {term}?', 'Best offer on base is rarely best offer on everything.'),
  c('deadline', 'We need an answer by tomorrow.', 'I want to give you a proper answer. Could I have until Friday? I will confirm either way.', 'A short, specific extension is easy to grant.'),
  c('current', 'What are you earning now?', 'I would rather focus on this role. From my research, {anchor} is a fair base for it. How does that compare?', 'It steers the talk to the value of the job, not your past.'),
  c('silence', '(Silence on the line.)', 'Say nothing. Wait. If it passes ten seconds, ask: what are your thoughts?', 'Whoever fills the silence usually gives ground.'),
  c('others', 'Others accepted this.', 'I can only speak for my own case. For this work, I believe {anchor} is right.', 'It declines the comparison without arguing with it.'),
  c('expect', 'What are your salary expectations?', 'I would like to understand the scope first. What band have you set for the {role} role?', 'The first number sets the range, so let them share theirs.'),
  c('number', 'Give me a number and I will take it to the team.', 'A base of {anchor} would let me say yes with confidence.', 'One clear figure is easier to carry to a manager than a range.'),
  c('high', 'That is higher than we expected.', 'I see. What did you have in mind, and what would it take to get closer to {anchor}?', 'A question keeps the door open.'),
  c('budget', 'There is no budget for that.', 'Understood. Could we agree a pay review at six months, with clear goals, in writing?', 'It moves the cost to later and ties it to proof.'),
  c('later', 'We can revisit salary after you join.', 'I am glad to. Can we put the date and the measures in the offer letter?', 'A promise in writing can be kept.'),
  c('equity', 'The equity makes up for the base.', 'Help me value it. How many units, what strike, what vesting and cliff?', 'Equity is a promise until you know the terms.'),
  c('bonus', 'With the bonus you will be well above that.', 'That helps. Is the bonus guaranteed or a target, and what was paid last year?', 'Only guaranteed money should replace base.'),
  c('experience', 'You do not have enough experience for more.', 'I understand the concern. Here is the result I would bring. What would show you it is worth {anchor}?', 'It answers with evidence and asks for the test.'),
  c('fair', 'We pay everyone at this level the same.', 'Then let us talk about level. What separates this level from the next one?', 'If pay follows level, the level is the lever.'),
  c('rescind', 'Are you saying you will turn us down?', 'No, I am keen to join. I want us both to start on terms that feel right.', 'Warmth removes the threat and keeps the ask.'),
  c('why', 'Why do you think you deserve more?', 'Because of the work I will do here and what I have done before. Let me give you one example.', 'A calm example beats a defence.'),
  c('market', 'Our research shows a lower market rate.', 'Could you share what it compares? Mine was for this scope and location, and points to {anchor}.', 'Comparing sources is a fair, friendly conversation.'),
  c('manager', 'I will have to check with my manager.', 'Of course. When would be a good time to speak again?', 'A date stops the request from fading.'),
  c('accept', 'So can I put you down as accepting?', 'I am very positive. Please send the written offer and I will reply within two days.', 'You never need to accept on the spot.'),
  c('start', 'We need you to start in two weeks.', 'I want to leave well. What is driving the date? I could meet you part way.', 'Knowing the reason shows what can bend.'),
  c('remote', 'Everyone is in the office five days.', 'I understand. Is there any flexibility after the first few months, or in particular weeks?', 'A smaller request is easier to approve.'),
  c('perks', 'Our benefits are worth a lot.', 'They matter to me. Could you send the details so I can value the whole package alongside base?', 'It takes them seriously without trading away the base.'),
  c('nego', 'We do not usually negotiate.', 'That is fine. I only want to raise one point: is a base of {anchor} possible?', 'Usually is not never, and one polite question costs little.'),
];

export const QUICK = ['band', 'best', 'deadline', 'current', 'silence'];
export const LOCAL_LAW = 'In some places employers may not ask this, so check the local rules.';
