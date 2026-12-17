export const CASE_DETAILS = {
  appTitle: 'Supreme Court of Friendship — Divorce Portal',
  disclaimer: 'Parody / Entertainment Only • Zero Legal Validity',
  caseNumber: 'FC-2026/DRAMA-007',
  separationDate: '17/12/26',
  partyA: {
    key: 'partyA',
    name: 'Animesh Mishra',
    role: 'Party A (Petitioner)',
  },
  partyB: {
    key: 'partyB',
    name: 'Shreya Bhowmik',
    role: 'Party B (Respondent)',
  },
  witness1: {
    key: 'witness1',
    name: 'Shreya Kapat',
    role: 'Witness 1',
  },
  witness2: {
    key: 'witness2',
    name: 'Barsha Singha',
    role: 'Witness 2',
  },
};

export const TREAT_COMPENSATION_ITEMS = [
  { id: 'biriyani', label: 'Biriyani Plate', amount: 250, defaultChecked: true },
  { id: 'coffee', label: 'Cold Coffee / Chai', amount: 150, defaultChecked: true },
  { id: 'momos', label: 'Momos Fine', amount: 200, defaultChecked: false },
  {
    id: 'emotional',
    label: 'Emotional Damage Fee (waived on apology)',
    amount: 1000000,
    defaultChecked: false,
    waivable: true,
  },
];

export const DEFAULT_GROUNDS = [
  'Left me on "Seen" without replying',
  "Didn't share food / refused to give a treat",
  'Too much unnecessary drama',
  'Forgot to call back as promised',
  'Stole my peace of mind & sleep schedule',
  '"I fell asleep" excuse for late replies',
];

export const DEFAULT_ASSETS_TERMS = [
  'Return borrowed chargers, pens, and hoodies immediately',
  'Send at least 3 reels/memes per week',
  'Zero awkward eye contact in college or public',
  'Clear all pending treat bills before final closure',
];

export const WITNESS_VERDICT_OPTIONS = [
  'Guilty',
  'Innocent',
  'Need Treat to Decide',
];
