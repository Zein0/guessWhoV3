export const colors = {
  background:    '#0A0A0F',
  surface:       '#13131A',
  surfaceRaised: '#1C1C26',
  border:        '#2A2A38',
  accent:        '#6C63FF',
  accentSoft:    '#6C63FF22',
  success:       '#22C55E',
  danger:        '#EF4444',
  warning:       '#F59E0B',
  textPrimary:   '#F0F0FF',
  textSecondary: '#8888AA',
  textMuted:     '#555570',
  overlay:       'rgba(0,0,0,0.75)',
  cardCrossed:   '#1A1A22',
} as const;

export const typography = {
  h1: { fontSize: 32, fontWeight: '800' as const, letterSpacing: -0.5 },
  h2: { fontSize: 24, fontWeight: '700' as const },
  h3: { fontSize: 18, fontWeight: '600' as const },
  body: { fontSize: 15, fontWeight: '400' as const },
  caption: { fontSize: 12, fontWeight: '400' as const },
  mono: { fontFamily: 'SpaceMono', fontSize: 20 },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;
