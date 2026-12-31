export type ResourceClass = 'Class 10' | 'Class 12';
export type ResourceType = 'TMA' | 'Practical File' | 'Study Material' | 'Exam Preparation';

export interface SampleResource {
  id: string;
  slug: string;
  title: string;
  classLevel: ResourceClass;
  subject: string;
  type: ResourceType;
  session: string;
  price: number;
  summary: string;
  highlights: string[];
  accentHex: string;
  pastelBg: string;
  coverVariant: 'violet' | 'emerald' | 'amber' | 'sky' | 'peach' | 'indigo';
  code: string;
  pagesLabel: string;
}

export const SAMPLE_RESOURCES: SampleResource[] = [
  {
    id: 'res-1',
    slug: 'sample-class-10-science-tma-pack',
    title: 'Science & Technology Solved TMA Guide',
    classLevel: 'Class 10',
    subject: 'Science (212)',
    type: 'TMA',
    session: '2025–26 · Sample',
    price: 149,
    summary:
      'Clear, cleanly formatted tutor-marked assignment structure designed for easy reading and neat presentation.',
    highlights: ['Structured question-answer layout', 'Clean printable PDF format', 'Sample preview structure'],
    accentHex: '#7358EB',
    pastelBg: 'var(--gradient-aurora-soft)',
    coverVariant: 'violet',
    code: '212',
    pagesLabel: 'Sample Edition',
  },
  {
    id: 'res-2',
    slug: 'sample-class-12-english-study-notes',
    title: 'English Core Complete Study Notes',
    classLevel: 'Class 12',
    subject: 'English (302)',
    type: 'Study Material',
    session: '2025–26 · Sample',
    price: 199,
    summary:
      'Chapter-wise simplified explanations, key vocabulary notes, and concise revision summaries arranged clearly.',
    highlights: ['Easy-to-scan chapter summaries', 'Grammar clarity sheets', 'Sample layout specimen'],
    accentHex: '#19A087',
    pastelBg: 'var(--gradient-mint-breeze)',
    coverVariant: 'emerald',
    code: '302',
    pagesLabel: 'Sample Edition',
  },
  {
    id: 'res-3',
    slug: 'sample-class-12-physics-practical-file',
    title: 'Physics Lab Practical Record Manual',
    classLevel: 'Class 12',
    subject: 'Physics (312)',
    type: 'Practical File',
    session: '2025–26 · Sample',
    price: 179,
    summary:
      'Well-organised experiment records with clean observation tables, neat diagrams, and aim-to-result formatting.',
    highlights: ['Step-by-step lab templates', 'Clear diagram placeholders', 'Sample edition label'],
    accentHex: '#DC942D',
    pastelBg: 'var(--gradient-sunset-mist)',
    coverVariant: 'amber',
    code: '312',
    pagesLabel: 'Sample Edition',
  },
  {
    id: 'res-4',
    slug: 'sample-class-10-mathematics-revision-kit',
    title: 'Mathematics Exam Revision Workbook',
    classLevel: 'Class 10',
    subject: 'Mathematics (211)',
    type: 'Exam Preparation',
    session: '2025–26 · Sample',
    price: 169,
    summary:
      'Formula sheets, worked concept walkthroughs, and topic-grouped practice sets to support steady revision.',
    highlights: ['Concise formula reference', 'Stepwise worked examples', 'Sample preview content'],
    accentHex: '#0284C7',
    pastelBg: 'linear-gradient(135deg, #EAF5FF 0%, #F0ECFF 100%)',
    coverVariant: 'sky',
    code: '211',
    pagesLabel: 'Sample Edition',
  },
  {
    id: 'res-5',
    slug: 'sample-class-10-home-science-practical',
    title: 'Home Science Practical Resource File',
    classLevel: 'Class 10',
    subject: 'Home Science (216)',
    type: 'Practical File',
    session: '2025–26 · Sample',
    price: 129,
    summary:
      'Neatly structured practical activities with approachable instructions designed for quick reference.',
    highlights: ['Activity-wise organisation', 'Student-friendly formatting', 'Sample placeholder'],
    accentHex: '#E15A47',
    pastelBg: 'linear-gradient(135deg, #FFF0E9 0%, #FFF4DF 100%)',
    coverVariant: 'peach',
    code: '216',
    pagesLabel: 'Sample Edition',
  },
  {
    id: 'res-6',
    slug: 'sample-class-12-business-studies-tma',
    title: 'Business Studies TMA & Quick Notes',
    classLevel: 'Class 12',
    subject: 'Business Studies (319)',
    type: 'TMA',
    session: '2025–26 · Sample',
    price: 159,
    summary:
      'Point-wise assignment structure paired with crisp summary highlights to simplify long chapters.',
    highlights: ['Clear bulleted answers', 'Version & session labelled', 'Sample edition only'],
    accentHex: '#5C42D4',
    pastelBg: 'var(--gradient-aurora-soft)',
    coverVariant: 'indigo',
    code: '319',
    pagesLabel: 'Sample Edition',
  },
];

export const CATEGORY_ITEMS = [
  {
    id: 'tmas',
    title: 'TMAs',
    description: 'Stay organised with your tutor-marked assignments.',
    accent: '#7358EB',
    surface: 'linear-gradient(145deg, #F4F1FF 0%, #EEEBFE 100%)',
    badge: 'Structured Guides',
    tagText: 'Class 10 & 12',
    href: '/explore?category=tmas',
  },
  {
    id: 'practical-files',
    title: 'Practical Files',
    description: 'Find practical resources for your subjects.',
    accent: '#19A087',
    surface: 'linear-gradient(145deg, #EEFCF8 0%, #DDF7F0 100%)',
    badge: 'Lab & Activity',
    tagText: 'Neat Formats',
    href: '/explore?category=practical-files',
  },
  {
    id: 'study-materials',
    title: 'Study Materials',
    description: 'Explore organised resources for your learning.',
    accent: '#DC942D',
    surface: 'linear-gradient(145deg, #FFFAF0 0%, #FEF0D7 100%)',
    badge: 'Notes & Summaries',
    tagText: 'Easy Reading',
    href: '/explore?category=study-materials',
  },
  {
    id: 'exam-preparation',
    title: 'Exam Preparation',
    description: 'Get resources to support your exam preparation.',
    accent: '#0284C7',
    surface: 'linear-gradient(145deg, #F0F9FF 0%, #E0F2FE 100%)',
    badge: 'Revision Ready',
    tagText: 'Focused Practice',
    href: '/explore?category=exam-preparation',
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Find your resources',
    description: 'Choose your class, subject and the resources you need.',
    accent: '#7358EB',
    pastel: '#EEEBFE',
  },
  {
    number: '02',
    title: 'Preview and purchase',
    description: "Understand what you're getting before completing your purchase.",
    accent: '#19A087',
    pastel: '#D9F6F0',
  },
  {
    number: '03',
    title: 'Access your library',
    description: 'Find your purchased resources in your student library.',
    accent: '#DC942D',
    pastel: '#FEF3E2',
  },
] as const;

export const TRUST_POINTS = [
  {
    id: 'info',
    title: 'Clear product information',
    description: 'Every listing shows subject, class, resource type, and format upfront.',
    accent: '#7358EB',
    bg: '#F2EFFF',
  },
  {
    id: 'session',
    title: 'Academic session and version details',
    description: 'Know which academic session each resource belongs to before deciding.',
    accent: '#19A087',
    bg: '#E8F9F4',
  },
  {
    id: 'pricing',
    title: 'Transparent pricing',
    description: 'Simple upfront numbers with no confusing bundles or hidden surprise fees.',
    accent: '#DC942D',
    bg: '#FFF6E6',
  },
  {
    id: 'payment',
    title: 'Secure payment experience',
    description: 'Planned with trusted checkout flows once payment integration is implemented.',
    accent: '#0284C7',
    bg: '#EAF5FF',
  },
  {
    id: 'support',
    title: 'Accessible customer support',
    description: 'Helpful guidance when you have questions about finding or using a resource.',
    accent: '#E15A47',
    bg: '#FFF0EC',
  },
] as const;

