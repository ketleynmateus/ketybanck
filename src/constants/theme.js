export const colors = {
  primary: '#820AD1',
  primaryDark: '#5C068C',
  primaryLight: '#BC93E6',
  primaryMuted: '#9B59B6',

  white: '#FFFFFF',
  black: '#000000',

  light: {
    background: '#FFFFFF',
    surface: '#F5F5F5',
    card: '#FFFFFF',
    text: '#1A1A1A',
    textSecondary: '#6B6B6B',
    textMuted: '#999999',
    border: '#E8E8E8',
    tabBar: '#FFFFFF',
    statusBar: 'dark',
  },

  dark: {
    background: '#000000',
    surface: '#1A1A1A',
    card: '#1A1A1A',
    text: '#FFFFFF',
    textSecondary: '#B3B3B3',
    textMuted: '#808080',
    border: '#2A2A2A',
    tabBar: '#000000',
    statusBar: 'light',
  },

  success: '#00C853',
  warning: '#FFB300',
  error: '#FF5252',

  cardGradient: ['#820AD1', '#5C068C', '#3D0066'],
  cardGradientLight: ['#9B59B6', '#820AD1', '#5C068C'],
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};

export const typography = {
  hero: { fontSize: 32, fontWeight: '700', letterSpacing: -0.5 },
  title: { fontSize: 24, fontWeight: '700', letterSpacing: -0.3 },
  subtitle: { fontSize: 18, fontWeight: '600' },
  body: { fontSize: 16, fontWeight: '400' },
  bodySmall: { fontSize: 14, fontWeight: '400' },
  caption: { fontSize: 12, fontWeight: '400' },
  label: { fontSize: 11, fontWeight: '600', letterSpacing: 0.5, textTransform: 'uppercase' },
};

export const shadows = {
  card: {
    shadowColor: '#820AD1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  soft: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
};
