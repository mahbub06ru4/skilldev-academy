/** Proposed live-session slots. Edit freely; the booking form reads from this list too. */
export const slots = [
  { id: 'slot-1', name: 'Slot 1', time: '3:30 PM – 4:45 PM', audience: 'Ideal for KG – Class 3', start: 30, length: 75 },
  { id: 'slot-2', name: 'Slot 2', time: '5:00 PM – 6:15 PM', audience: 'Ideal for Class 3 – Class 5', start: 120, length: 75 },
  { id: 'slot-3', name: 'Slot 3', time: '6:45 PM – 8:00 PM', audience: 'Ideal for Class 6 – Class 8', start: 225, length: 75 },
  { id: 'slot-4', name: 'Slot 4', time: '8:00 PM – 9:00 PM', audience: 'Individual Quran, Language & Coding Clinics', start: 300, length: 60 },
];

/** Minutes in the 3:00 PM – 9:00 PM window, used to draw the day timeline. */
export const WINDOW_MINUTES = 360;

export const blendedFeatures = [
  '2–3 days/week live sessions',
  'Recorded lessons',
  'Guided practice',
  'Flexible learning support',
];
