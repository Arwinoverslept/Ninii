/**
 * Final reveal text. The ONLY file with the creator's name.
 * Separate from content.ts on purpose: it is bundled with the scrapbook,
 * so it is not downloaded while the countdown is showing, and the
 * signature is not put on the page until "Find out" is tapped.
 */
export const finaleText = {
  coverTitle: 'Ninii',
  coverYear: '2027',
  question: 'Sooo... who’s responsible for all this effort?',
  button: 'Find out',
  lines: [
    'Well, let’s just say someone thinks you’re pretty special.',
    'And yes, that someone is me. HAHAHA.',
  ],
  closing: [
    'I hope this little surprise made you smile.',
    'Here’s to more random conversations, food trips, laughs, and beautiful sunsets.',
    'Happy Birthday, Ninii!',
  ],
  signoffLead: 'With love,',
  signature: 'Arwin ♡',
  videoLead: 'and one more thing ♡',
  again: 'Start from the beginning',
} as const;
