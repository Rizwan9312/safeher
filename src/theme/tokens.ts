export const colors = {
  primary: '#C2185B',
  primaryDark: '#880E4F',
  primaryLight: '#FCE4EC',
  teal: '#00897B',
  danger: '#D32F2F',
  warning: '#F57C00',
  safe: '#388E3C',
  surface: '#FAFAFA',
  card: '#FFFFFF',
  textPrimary: '#1A1A1A',
  textSecondary: '#6B6B6B',
  border: '#E0E0E0',
  transparent: 'transparent',
};

export const typography = {
  h1: { fontSize: 24, fontWeight: '700' as const },
  h2: { fontSize: 20, fontWeight: '600' as const },
  h3: { fontSize: 16, fontWeight: '600' as const },
  body: { fontSize: 14, fontWeight: '400' as const },
  caption: { fontSize: 12, fontWeight: '400' as const },
  label: { fontSize: 11, fontWeight: '500' as const, textTransform: 'uppercase' as const },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  round: 9999,
};

export const theme = {
  colors,
  typography,
  spacing,
  radius,
};

export type Theme = typeof theme;
