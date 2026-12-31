export const ICON_SIZES = {
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
} as const;

export const ICON_STROKE_WIDTH = 1.75;

export type IconSizeKey = keyof typeof ICON_SIZES;

