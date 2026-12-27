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
  /** Longer profile, shown when the card is expanded. */
  details?: { heading: string; text: string }[];
  photo?: string;
}

export const founder: Member = {
  role: 'Founder',
  name: 'Engr. Mahi',
  bio: 'Founder of SkillDev Academy.',
  details: [
    {
      heading: 'The mission of the academy',
      text: 'Empower children and adults with moral values, global communication skills, and practical technology knowledge while supporting their regular school or work.',
    },
    {
      heading: 'The vision',
      text: 'A globally connected learning community that starts online and may expand into physical innovation and language learning facilities.',
    },
    { heading: 'Background and experience', text: 'Details will be added soon.' },
  ],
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
