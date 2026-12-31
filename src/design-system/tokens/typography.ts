export interface TypeSpec {
  name: string;
  className: string;
  size: string;
  lineHeight: string;
  tracking: string;
  weight: string;
  sample: string;
  usage: string;
}

export const TYPOGRAPHY_SCALE: TypeSpec[] = [
  {
    name: 'Display XL',
    className: 'type-display-xl',
    size: '44px – 84px',
    lineHeight: '1.02',
    tracking: '-0.04em',
    weight: '600',
    sample: 'Clarity for every chapter.',
    usage: 'Hero editorial statement',
  },
  {
    name: 'Display Large',
    className: 'type-display-lg',
    size: '36px – 60px',
    lineHeight: '1.06',
    tracking: '-0.03em',
    weight: '600',
    sample: 'Structured learning, refined.',
    usage: 'Feature showcase banners',
  },
  {
    name: 'Heading 1',
    className: 'type-h1',
    size: '30px – 44px',
    lineHeight: '1.12',
    tracking: '-0.03em',
    weight: '600',
    sample: 'Page Title Hierarchy',
    usage: 'Primary page headers',
  },
  {
    name: 'Heading 2',
    className: 'type-h2',
    size: '24px – 34px',
    lineHeight: '1.18',
    tracking: '-0.02em',
    weight: '600',
    sample: 'Section Headline System',
    usage: 'Major page sections',
  },
  {
    name: 'Heading 3',
    className: 'type-h3',
    size: '20px – 26px',
    lineHeight: '1.25',
    tracking: '-0.02em',
    weight: '600',
    sample: 'Modular Card & Group Heading',
    usage: 'Sub-sections & modals',
  },
  {
    name: 'Heading 4',
    className: 'type-h4',
    size: '18px – 20px',
    lineHeight: '1.32',
    tracking: '-0.006em',
    weight: '600',
    sample: 'Compact Component Heading',
    usage: 'Card titles & callouts',
  },
  {
    name: 'Body Large',
    className: 'type-body-lg',
    size: '18px',
    lineHeight: '1.60',
    tracking: '-0.006em',
    weight: '400',
    sample: 'Designed to make Class 10 and Class 12 digital study resources effortless to read, organise, and navigate.',
    usage: 'Lead paragraphs & intros',
  },
  {
    name: 'Body Medium',
    className: 'type-body-md',
    size: '16px',
    lineHeight: '1.60',
    tracking: '-0.006em',
    weight: '400',
    sample: 'Primary reading copy balanced for long-form clarity across warm ivory and midnight navy surfaces.',
    usage: 'Default body prose',
  },
  {
    name: 'Body Small',
    className: 'type-body-sm',
    size: '14px',
    lineHeight: '1.50',
    tracking: '0em',
    weight: '400',
    sample: 'Supporting interface copy, helper text, card summaries, and structured form descriptions.',
    usage: 'Secondary UI copy',
  },
  {
    name: 'Caption',
    className: 'type-caption',
    size: '12px',
    lineHeight: '1.40',
    tracking: '0em',
    weight: '500',
    sample: 'Updated token metadata • Tabular figures 0123456789',
    usage: 'Timestamps, tags & footnotes',
  },
  {
    name: 'Overline',
    className: 'type-overline',
    size: '11px',
    lineHeight: '1.25',
    tracking: '0.09em',
    weight: '600',
    sample: 'Independent Learning Platform',
    usage: 'Eyebrow labels & categories',
  },
  {
    name: 'Button Text',
    className: 'type-button',
    size: '14px',
    lineHeight: '1.00',
    tracking: '-0.005em',
    weight: '500',
    sample: 'Explore Resources',
    usage: 'Actions & interactive triggers',
  },
];

