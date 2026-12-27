import {
  BookOpen,
  Bot,
  BrainCircuit,
  Calculator,
  CodeXml,
  Globe,
  GraduationCap,
  Mic,
  Lightbulb,
  SpellCheck,
  MessagesSquare,
  Puzzle,
  Send,
  type LucideIcon,
} from 'lucide-react';

export type TrackId = 'foundation' | 'innovators';
export type Accent = 'emerald' | 'indigo' | 'amber' | 'rose' | 'sky';

export interface Topic {
  name: string;
  detail: string;
}

export interface Subject {
  title: string;
  summary: string;
  icon: LucideIcon;
  accent: Accent;
  topics: Topic[];
  /** e.g. '৳1,500 / month'. Shown on the course page. */
  price?: string;
}

export interface Track {
  id: TrackId;
  title: string;
  shortTitle: string;
  grades: string;
  subtitle: string;
  subjects: Subject[];
}

const t = (name: string, detail: string): Topic => ({ name, detail });

export const tracks: Track[] = [
  {
    id: 'foundation',
    title: 'Early Years & Primary Foundation',
    shortTitle: 'Primary Foundation',
    grades: 'KG to Class 5',
    subtitle:
      'Building strong spiritual roots, language fluency, and creative logic alongside primary school.',
    subjects: [
      {
        title: 'Quran & Conversational Arabic',
        summary: 'Gentle, step-by-step recitation with everyday spoken Arabic.',
        icon: BookOpen,
        accent: 'emerald',
        topics: [
          t('Noorani Qaida', 'Recognising Arabic letters, their sounds and how they join.'),
          t('Nazera', 'Reading from the Mushaf by sight with patient, guided practice.'),
          t('Tajweed', 'Age-appropriate rules for pronouncing the Quran correctly.'),
          t('Daily Duas', 'Short supplications for everyday moments, with their meanings.'),
          t('Spoken Arabic', 'Greetings, classroom phrases and simple conversations.'),
        ],
      },
      {
        title: 'Abacus & Mental Math',
        summary: 'Number sense with beads first, then quick calculation in the head.',
        icon: Calculator,
        accent: 'amber',
        topics: [
          t('Abacus Basics', 'Learning the beads, place value and correct finger movements.'),
          t('Addition & Subtraction', 'Step-by-step practice on the abacus.'),
          t('Visualisation', 'Picturing the abacus to calculate without it.'),
          t('Mental Math', 'Number sense and quick strategies without rote pressure.'),
        ],
      },
      {
        title: 'English Phonics',
        summary: 'Letter sounds that open the door to confident reading and spelling.',
        icon: SpellCheck,
        accent: 'sky',
        topics: [
          t('Letter Sounds', 'Matching each letter with the sound it makes.'),
          t('Blending', 'Joining sounds together to read new words.'),
          t('Digraphs', 'Letter pairs such as sh, ch and th.'),
          t('Reading & Spelling', 'Reading short stories and spelling by sound.'),
        ],
      },
      {
        title: 'Academic Concept Booster',
        summary: 'Reinforces school ideas through play, discussion and practice.',
        icon: Lightbulb,
        accent: 'indigo',
        topics: [
          t('English Speaking', 'Speaking in full sentences with growing confidence.'),
          t('Science Curiosity', 'Asking “why” and testing ideas with simple activities.'),
          t('Cambridge-Aligned Concepts', 'Concept reinforcement aligned with Cambridge-style learning objectives.'),
        ],
      },
      {
        title: 'Language Exposure',
        summary: 'Early, friendly contact with home and global languages.',
        icon: Globe,
        accent: 'sky',
        topics: [
          t('Arabic', 'Vocabulary and listening that support Quran learning.'),
          t('English', 'Confidence in reading, listening and speaking.'),
          t('Bangla', 'Keeping the mother tongue strong through stories and writing.'),
          t('Mandarin or Japanese', 'An introductory taste: greetings, sounds and first characters.'),
        ],
      },
      {
        title: 'Early Coding & Logic',
        summary: 'Thinking in steps before typing a single line of code.',
        icon: Puzzle,
        accent: 'amber',
        topics: [
          t('Computational Thinking', 'Breaking problems into steps and spotting patterns.'),
          t('ScratchJr', 'Making characters move and tell stories with picture blocks.'),
          t('Visual Programming', 'Building animations and mini-games by snapping blocks together.'),
          t('Logic Games', 'Puzzles that build patience and reasoning.'),
        ],
      },
      {
        title: 'Adab & Communication',
        summary: 'Character, courtesy and the courage to speak up.',
        icon: MessagesSquare,
        accent: 'rose',
        topics: [
          t('Islamic Manners', 'Respect, honesty and kindness in daily life.'),
          t('Gratitude', 'Noticing blessings and saying thank you meaningfully.'),
          t('Confidence', 'A safe space to try, make mistakes and try again.'),
          t('Public Speaking', 'Short presentations that grow with the child.'),
        ],
      },
    ],
  },
  {
    id: 'innovators',
    title: 'Junior Innovators & Future Tech',
    shortTitle: 'Junior Innovators',
    grades: 'Class 6 to Class 8',
    subtitle: 'Turning screen consumers into creative builders, coders, and ethical technology users.',
    subjects: [
      {
        title: 'Programming & Software Foundations',
        summary: 'From first Python script to simple web and app projects.',
        icon: CodeXml,
        accent: 'indigo',
        topics: [
          t('Python', 'Variables, loops, functions and small useful programs.'),
          t('Algorithms', 'Designing clear, efficient steps to solve problems.'),
          t('Web Development', 'Building pages with HTML, CSS and a little JavaScript.'),
          t('App Development', 'Planning screens and prototyping a beginner mobile app.'),
        ],
      },
      {
        title: 'Advanced AI & Prompt Engineering',
        summary: 'Understand how AI works, and use it honestly and safely.',
        icon: BrainCircuit,
        accent: 'sky',
        topics: [
          t('AI Fundamentals', 'What AI is, what it is not, and where it makes mistakes.'),
          t('Machine Learning Concepts', 'How models learn from examples and why data matters.'),
          t('AI Assistants', 'Writing clear prompts and checking the answers.'),
          t('Ethical AI Use', 'Honesty, privacy, bias and doing your own thinking.'),
          t('Creative AI Projects', 'Supervised projects that combine ideas with AI tools.'),
        ],
      },
      {
        title: 'Robotics & Embedded Systems',
        summary: 'Simulate circuits first, then explore real boards.',
        icon: Bot,
        accent: 'amber',
        topics: [
          t('Virtual Circuit Simulation', 'Wiring and testing circuits safely in the browser.'),
          t('Sensor Logic', 'Making decisions from light, distance or temperature readings.'),
          t('Arduino & micro:bit', 'Programming popular beginner boards, in simulation or on hardware.'),
          t('Beginner Robotics Projects', 'Small builds such as line-following or alarm logic.'),
        ],
      },
      {
        title: 'Drone Technology & Aerodynamics',
        summary: 'The science of flight, explored through simulation and safety.',
        icon: Send,
        accent: 'rose',
        topics: [
          t('Principles of Flight', 'Lift, thrust, drag and weight.'),
          t('Aerodynamics', 'How shape and airflow affect flight.'),
          t('Flight Simulation', 'Practising controls in a virtual environment.'),
          t('Navigation Concepts', 'Orientation, waypoints and simple flight planning.'),
          t('Safety Awareness', 'Responsible flying, privacy and following local rules.'),
        ],
      },
      {
        title: 'Spoken English',
        summary: 'Fluent, confident speaking for class, presentations and daily life.',
        icon: Mic,
        accent: 'sky',
        topics: [
          t('Everyday Conversation', 'Talking naturally about familiar topics.'),
          t('Pronunciation', 'Clear sounds, stress and rhythm.'),
          t('Vocabulary Building', 'Useful words and phrases, practised in sentences.'),
          t('Presentations', 'Planning and giving short talks with confidence.'),
        ],
      },
      {
        title: 'IELTS Foundation',
        summary: 'Early skill-building for IELTS. The official test is generally recommended from age 16.',
        icon: GraduationCap,
        accent: 'indigo',
        topics: [
          t('Listening', 'Following talks and conversations and noting key details.'),
          t('Reading', 'Finding main ideas and information in longer texts.'),
          t('Writing', 'Organising clear paragraphs and short essays.'),
          t('Speaking', 'Answering questions and discussing ideas in interview style.'),
        ],
      },
      {
        title: 'Quran, Arabic & Global Languages',
        summary: 'Deeper recitation and understanding alongside new languages.',
        icon: BookOpen,
        accent: 'emerald',
        topics: [
          t('Tajweed Refinement', 'Improving accuracy and fluency in recitation.'),
          t('Quranic Vocabulary', 'Frequently occurring words and their meanings.'),
          t('Conversational Arabic', 'Practical speaking and listening.'),
          t('Mandarin / Japanese', 'Introductory learning of sounds, phrases and script.'),
        ],
      },
    ],
  },
];

export const journey: { stage: string; grades: string; text: string; track: TrackId }[] = [
  { stage: 'KG', grades: 'First steps', text: 'Letters, listening, manners and playful logic.', track: 'foundation' },
  { stage: 'Primary Foundation', grades: 'Class 1–5', text: 'Recitation, languages, concepts and visual coding.', track: 'foundation' },
  { stage: 'Junior Innovators', grades: 'Class 6–8', text: 'Python, AI, robotics and flight science.', track: 'innovators' },
  { stage: 'Future Skills', grades: 'Beyond', text: 'A creative, ethical and confident mindset to build on.', track: 'innovators' },
];
