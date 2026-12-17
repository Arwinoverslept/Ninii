/**
 * Every word on the site lives here, so wording can change without
 * touching any component.
 *
 * The final reveal text (with the creator's name) is in contentFinale.ts.
 */
export const countdownText = {
  eyebrow: 'for Ninii',
  title: 'Something special is waiting for you...',
  note: 'opens on the 15th of January',
  labels: { days: 'days', hours: 'hours', minutes: 'minutes', seconds: 'seconds' },
  opening: 'It’s your day',
} as const;

export const introText = {
  eyebrow: 'January 15',
  title: 'Happy Birthday,',
  name: 'Ninii!',
  body: 'Today is all about you. So I made a little something to celebrate the wonderful person you are.',
  accent: 'keep scrolling',
} as const;

export const galleryText = {
  number: 'No. 01',
  title: 'A little collection of you',
  accent: 'tap any photo',
} as const;

export const storyText = {
  number: 'No. 02',
  title: 'A little visual story',
  shuffleHint: 'tap to shuffle',
} as const;

export const letterText = {
  number: 'No. 03',
  title: 'A letter for you',
  greeting: 'Happy Birthday, Ninii!',
  paragraphs: [
    'First things first: I hope today is ridiculously good to you. Good food, good drinks, zero stress, and a camera roll full of pictures you actually like.',
    'I’m not sure if anyone’s told you yet today, but your smile is a little unfair. It shows up and the whole day just gets better. Your laugh too. I’ll gladly take credit for as many of those as I can.',
    'I like the way you talk, the way your humor sneaks up on me when I least expect it, and all those little quirks that make you so you. Please never change them. Well… maybe a few. HAHAHA.',
    'And honestly, being around you is easy in the best way. Random food trips, drink runs, or just watching the sky turn orange. It all feels comfortable when you’re there.',
    'So here’s to a year that gives you more reasons to laugh, exciting little adventures, and everything your heart has been quietly wishing for. You deserve all the good things coming your way, and then some.',
  ],
  closing: 'Enjoy your day, birthday girl.',
  signoff: '— you’ll find out soon ♡',
} as const;

export const wishText = {
  title: 'Make a wish!',
  prompt: 'Before anything else, make a little wish.',
  hint: 'Tap the candles, or',
  button: 'Blow out the candles',
  relight: 'Light them again',
  message:
    'I hope every little wish you make finds its way to you. You deserve a year full of happiness, laughter, and beautiful surprises.',
} as const;

// The final reveal text lives in ./contentFinale.ts (kept apart so it only
// downloads once the scrapbook unlocks).
