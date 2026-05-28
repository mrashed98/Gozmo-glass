export { Colors, CategoryColors } from './colors';
export type { ColorKey } from './colors';

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const Radius = {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const FontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  display: 40,
} as const;

export const FontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
};

export const Typography = {
  display: {
    fontWeight: FontWeight.bold,
    fontSize: FontSize.display,
    letterSpacing: -1,
  },
  h1: {
    fontWeight: FontWeight.bold,
    fontSize: FontSize.xxxl,
    letterSpacing: -0.5,
  },
  h2: {
    fontWeight: FontWeight.semibold,
    fontSize: FontSize.xxl,
    letterSpacing: -0.3,
  },
  h3: {
    fontWeight: FontWeight.semibold,
    fontSize: FontSize.xl,
  },
  body: {
    fontWeight: FontWeight.regular,
    fontSize: FontSize.md,
  },
  bodySmall: {
    fontWeight: FontWeight.regular,
    fontSize: FontSize.sm,
  },
  caption: {
    fontWeight: FontWeight.regular,
    fontSize: FontSize.xs,
  },
  mono: {
    fontFamily: 'Courier',
    fontSize: FontSize.md,
    letterSpacing: 2,
  },
} as const;
