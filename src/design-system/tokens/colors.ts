export interface ColorSwatch {
  name: string;
  token: string;
  hex: string;
  role: string;
  onDark?: boolean;
}

export const CORE_BRAND_COLORS: ColorSwatch[] = [
  {
    name: 'Warm Ivory',
    token: '--color-ivory-100',
    hex: '#F7F6F2',
    role: 'Primary light background canvas',
    onDark: false,
  },
  {
    name: 'Midnight Navy',
    token: '--color-navy-900',
    hex: '#111426',
    role: 'Primary headings, dark surfaces & strong contrast',
    onDark: true,
  },
  {
    name: 'Electric Violet',
    token: '--color-violet-600',
    hex: '#7358EB',
    role: 'Primary brand accent & key actions',
    onDark: true,
  },
  {
    name: 'Emerald',
    token: '--color-emerald-500',
    hex: '#20B99A',
    role: 'Success states & positive indicators',
    onDark: true,
  },
  {
    name: 'Amber',
    token: '--color-amber-500',
    hex: '#F4B65D',
    role: 'Highlights & selected attention elements',
    onDark: false,
  },
];

export const NEUTRAL_SCALE: ColorSwatch[] = [
  { name: 'Ivory 50', token: '--color-ivory-50', hex: '#FCFBF9', role: 'Subtle elevated surface' },
  { name: 'Ivory 100', token: '--color-ivory-100', hex: '#F7F6F2', role: 'Canvas background' },
  { name: 'Ivory 200', token: '--color-ivory-200', hex: '#EFEDE6', role: 'Sunken / hover fill' },
  { name: 'Ivory 300', token: '--color-ivory-300', hex: '#E4E1D6', role: 'Soft divider tint' },
  { name: 'Ivory 400', token: '--color-ivory-400', hex: '#D1CDC0', role: 'Strong warm border' },
  { name: 'Navy 200', token: '--color-navy-200', hex: '#C3C8DB', role: 'Dark mode secondary text', onDark: false },
  { name: 'Navy 400', token: '--color-navy-400', hex: '#757EA3', role: 'Muted labels & hints', onDark: true },
  { name: 'Navy 500', token: '--color-navy-500', hex: '#565F85', role: 'Tertiary body text', onDark: true },
  { name: 'Navy 600', token: '--color-navy-600', hex: '#3D456B', role: 'Secondary body text', onDark: true },
  { name: 'Navy 800', token: '--color-navy-800', hex: '#1E233E', role: 'Dark hover surface', onDark: true },
  { name: 'Navy 900', token: '--color-navy-900', hex: '#111426', role: 'Primary text / dark surface', onDark: true },
  { name: 'Navy 950', token: '--color-navy-950', hex: '#0A0C18', role: 'Dark theme canvas', onDark: true },
];

export const SEMANTIC_TOKENS = [
  {
    group: 'Backgrounds & Surfaces',
    items: [
      { label: 'Canvas', cssVar: '--bg-canvas', usage: 'Page backdrop' },
      { label: 'Surface', cssVar: '--bg-surface', usage: 'Cards & panels' },
      { label: 'Elevated', cssVar: '--bg-surface-elevated', usage: 'Modals & popovers' },
      { label: 'Sunken', cssVar: '--bg-surface-sunken', usage: 'Inputs & subtle wells' },
      { label: 'Inverse', cssVar: '--bg-surface-inverse', usage: 'High-contrast sections' },
    ],
  },
  {
    group: 'Text Hierarchy',
    items: [
      { label: 'Primary', cssVar: '--text-primary', usage: 'Headings & key copy' },
      { label: 'Secondary', cssVar: '--text-secondary', usage: 'Descriptions & labels' },
      { label: 'Tertiary', cssVar: '--text-tertiary', usage: 'Supporting metadata' },
      { label: 'Muted', cssVar: '--text-muted', usage: 'Placeholders & captions' },
      { label: 'Link', cssVar: '--text-link', usage: 'Interactive references' },
    ],
  },
  {
    group: 'Status & Feedback',
    items: [
      { label: 'Primary Brand', cssVar: '--brand-primary', usage: 'CTAs & active state' },
      { label: 'Success', cssVar: '--status-success', usage: 'Confirmed & ready' },
      { label: 'Warning', cssVar: '--status-warning', usage: 'Attention & review' },
      { label: 'Error', cssVar: '--status-error', usage: 'Validation & destructive' },
      { label: 'Info', cssVar: '--status-info', usage: 'Neutral system notices' },
    ],
  },
] as const;

export const ACCENT_SCALES = [
  {
    name: 'Electric Violet',
    shades: [
      { step: '50', hex: '#F6F4FF' },
      { step: '100', hex: '#EEEBFE' },
      { step: '300', hex: '#C2B6F8' },
      { step: '500', hex: '#876FF0' },
      { step: '600', hex: '#7358EB' },
      { step: '700', hex: '#5C42D4' },
      { step: '900', hex: '#372582' },
    ],
  },
  {
    name: 'Emerald',
    shades: [
      { step: '50', hex: '#EFFCF9' },
      { step: '100', hex: '#D9F6F0' },
      { step: '300', hex: '#7EDCC8' },
      { step: '500', hex: '#20B99A' },
      { step: '600', hex: '#19A087' },
      { step: '700', hex: '#148671' },
      { step: '900', hex: '#0A4A3F' },
    ],
  },
  {
    name: 'Amber',
    shades: [
      { step: '50', hex: '#FFFAF1' },
      { step: '100', hex: '#FEF3E2' },
      { step: '300', hex: '#F9D8A5' },
      { step: '500', hex: '#F4B65D' },
      { step: '600', hex: '#DC942D' },
      { step: '700', hex: '#B9751D' },
      { step: '900', hex: '#663D0C' },
    ],
  },
] as const;

export const CURATED_PAIRINGS = [
  {
    name: 'Aurora Wash',
    cssVar: '--gradient-aurora-soft',
    mood: 'Optimistic · Welcoming · Balanced',
    description: 'Signature hero atmosphere blending soft violet mist, mint freshness, and warm sunbeam cream.',
    chips: ['#F0ECFF', '#EAFAF6', '#FFF4DF'],
  },
  {
    name: 'Sunset Mist',
    cssVar: '--gradient-sunset-mist',
    mood: 'Playful · Warm · Encouraging',
    description: 'Warm amber-to-lavender wash ideal for milestone highlights and motivational callouts.',
    chips: ['#FFF4DF', '#FFECE4', '#F2ECFF'],
  },
  {
    name: 'Mint Breeze',
    cssVar: '--gradient-mint-breeze',
    mood: 'Focused · Calm · Trustworthy',
    description: 'Crisp emerald and sky tint designed for organised collections and serene study previews.',
    chips: ['#E6F9F4', '#EDF7FF', '#F5F1FF'],
  },
  {
    name: 'Editorial Navy',
    cssVar: '--gradient-navy',
    mood: 'Confident · High-Contrast · Premium',
    description: 'Strategic dark contrast band illuminated with subtle violet and emerald radial glow.',
    chips: ['#171B32', '#111426', '#7358EB'],
    dark: true,
  },
] as const;

