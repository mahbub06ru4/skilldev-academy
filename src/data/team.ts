/**
 * Founder and trainer profiles. Replace the placeholders with real, approved details.
 * Leave `name` empty to show "Name to be announced".
 * Photos (optional): put the file in public/team/ and set e.g. photo: 'team/founder.jpg'.
 */
export interface Member {
  role: string;
  name: string;
  bio: string;
  qualifications?: string[];
  photo?: string;
}

export const founder: Member = {
  role: 'Founder',
  name: '',
  bio: 'The founder’s story, background and hopes for every learner will be shared here.',
};

const trainer = (role: string, bio: string): Member => ({ role, name: '', bio });

export const trainers: Member[] = [
  trainer('Quran & Tajweed Trainer', 'Guides Noorani Qaida, Nazera, Tajweed and daily duas.'),
  trainer('Arabic & Languages Trainer', 'Supports Arabic, English, Bangla and introductory Mandarin or Japanese.'),
  trainer('Academic Concepts Trainer', 'Reinforces mental math, phonics and science curiosity.'),
  trainer('Coding & AI Trainer', 'Leads programming, computational thinking and ethical AI learning.'),
  trainer('Robotics & Drone Trainer', 'Leads circuits, sensors, robotics and flight science.'),
  trainer('Adab & Communication Trainer', 'Nurtures manners, confidence and public speaking.'),
];
