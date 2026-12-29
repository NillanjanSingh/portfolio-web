export interface Popup {
  title: string
  text: string
  /** Label, then what it does: another popup's name, 'coffee' or 'restart'. Nothing means it just closes. */
  buttons: [string, string?][]
  /** Position on screen, 0 to 1 */
  x: number
  y: number
}

export const popups: Record<string, Popup> = {
  sleep: {
    title: 'Sleep quit unexpectedly.',
    text: 'It lasted 11 minutes, which is a new record.',
    buttons: [['Reopen', 'awake'], ['Good']],
    x: 0.95,
    y: 0.2,
  },
  awake: {
    title: "Sleep can't be opened.",
    text: 'The developer is still using this computer.',
    buttons: [['Force quit developer', 'restart'], ['Fine']],
    x: 0.99,
    y: 0.66,
  },
  tabs: {
    title: '127 tabs are open.',
    text: 'One of them is playing music.',
    buttons: [['Find it', 'found'], ['Live with it']],
    x: 0.58,
    y: 0.98,
  },
  found: {
    title: 'Found it.',
    text: 'Ten hours of rain sounds. It stays.',
    buttons: [['Fair enough']],
    x: 0.58,
    y: 0.8,
  },
  battery: {
    title: 'Developer battery is low.',
    text: 'Please connect the developer to coffee.',
    buttons: [['Pour coffee', 'coffee'], ['Ignore', 'ignored']],
    x: 0.9,
    y: 0.02,
  },
  charged: {
    title: 'Developer battery is fine.',
    text: 'This will not last.',
    buttons: [['Good to know']],
    x: 0.9,
    y: 0.02,
  },
  ignored: {
    title: 'Noted.',
    text: 'Running on spite until further notice.',
    buttons: [['Impressive']],
    x: 0.9,
    y: 0.1,
  },
  restarted: {
    title: 'Developer restarted.',
    text: 'No lessons were learned.',
    buttons: [['Carry on']],
    x: 0.86,
    y: 0.2,
  },
}
