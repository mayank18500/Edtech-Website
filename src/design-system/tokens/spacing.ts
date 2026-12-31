export const SPACING_SCALE = [
  { token: '--space-1', px: 4, rem: '0.25rem', use: 'Tight icon gaps' },
  { token: '--space-2', px: 8, rem: '0.5rem', use: 'Inline element spacing' },
  { token: '--space-3', px: 12, rem: '0.75rem', use: 'Compact control padding' },
  { token: '--space-4', px: 16, rem: '1rem', use: 'Base component gutter' },
  { token: '--space-5', px: 20, rem: '1.25rem', use: 'Card inner spacing (sm)' },
  { token: '--space-6', px: 24, rem: '1.5rem', use: 'Standard card padding' },
  { token: '--space-8', px: 32, rem: '2rem', use: 'Group & grid separation' },
  { token: '--space-10', px: 40, rem: '2.5rem', use: 'Panel vertical rhythm' },
  { token: '--space-12', px: 48, rem: '3rem', use: 'Sub-section spacing' },
  { token: '--space-16', px: 64, rem: '4rem', use: 'Section gap (mobile)' },
  { token: '--space-20', px: 80, rem: '5rem', use: 'Section gap (tablet)' },
  { token: '--space-24', px: 96, rem: '6rem', use: 'Section gap (desktop)' },
] as const;

export const RADIUS_SCALE = [
  { token: '--radius-xs', value: '4px', use: 'Tiny badges & indicators' },
  { token: '--radius-sm', value: '8px', use: 'Tooltips & compact chips' },
  { token: '--radius-md', value: '12px', use: 'Buttons, inputs & dropdowns' },
  { token: '--radius-lg', value: '16px', use: 'Standard cards & alerts' },
  { token: '--radius-xl', value: '20px', use: 'Featured cards & panels' },
  { token: '--radius-2xl', value: '24px', use: 'Modals & showcase surfaces' },
  { token: '--radius-3xl', value: '32px', use: 'Editorial hero frames' },
  { token: '--radius-full', value: '9999px', use: 'Pills, avatars & toggles' },
] as const;

export const ELEVATION_SCALE = [
  { name: 'XS', token: '--shadow-xs', use: 'Subtle input & chip lift' },
  { name: 'SM', token: '--shadow-sm', use: 'Resting cards & buttons' },
  { name: 'MD', token: '--shadow-md', use: 'Hovered cards & menus' },
  { name: 'LG', token: '--shadow-lg', use: 'Dropdowns & floating panels' },
  { name: 'XL', token: '--shadow-xl', use: 'Modals & commanding overlays' },
  { name: 'Brand', token: '--shadow-brand', use: 'Primary accent CTAs' },
] as const;

export const CONTAINER_WIDTHS = [
  { name: 'SM', token: '--container-sm', value: '640px', use: 'Focused reading / forms' },
  { name: 'MD', token: '--container-md', value: '768px', use: 'Tablet breakpoint' },
  { name: 'LG', token: '--container-lg', value: '1024px', use: 'Desktop breakpoint' },
  { name: 'XL', token: '--container-xl', value: '1240px', use: 'Primary app canvas' },
  { name: '2XL', token: '--container-2xl', value: '1400px', use: 'Wide editorial layouts' },
] as const;

