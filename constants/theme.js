export const theme = {
  colors: {
    background:   '#f2faf5',
    surface:      '#ffffff',
    surfaceAlt:   '#eaf6ef',
    primary:      '#6aaa83',
    primaryLight: '#e0f3e9',
    primaryDark:  '#4d8a65',
    secondary:    '#62c295',
    success:      '#3d9e6a',
    successLight: '#d4eddf',
    warning:      '#d4a030',
    warningLight: '#fef5e0',
    error:        '#d95565',
    errorLight:   '#fde8ec',
    text:         '#1a2e22',
    textSecondary:'#4e7260',
    textTertiary: '#8aaa97',
    border:       '#c8e4d4',
    divider:      '#e0f3e9',
  },
  spacing: {
    xs:  4,
    sm:  8,
    md:  16,
    lg:  24,
    xl:  32,
    xxl: 48,
  },
  radius: {
    sm:   10,
    md:   16,
    lg:   22,
    xl:   32,
    xxl:  40,
    full: 9999,
  },
  typography: {
    h1:         { fontSize: 32, fontWeight: '700', lineHeight: 40 },
    h2:         { fontSize: 24, fontWeight: '700', lineHeight: 32 },
    h3:         { fontSize: 20, fontWeight: '600', lineHeight: 28 },
    h4:         { fontSize: 18, fontWeight: '600', lineHeight: 26 },
    body:       { fontSize: 16, fontWeight: '400', lineHeight: 24 },
    bodyMedium: { fontSize: 16, fontWeight: '500', lineHeight: 24 },
    bodySmall:  { fontSize: 14, fontWeight: '400', lineHeight: 20 },
    caption:    { fontSize: 12, fontWeight: '400', lineHeight: 16 },
    label:      { fontSize: 12, fontWeight: '600', lineHeight: 16, letterSpacing: 0.5 },
  },
  shadow: {
    sm: {
      shadowColor: '#6aaa83',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 6,
      elevation: 2,
    },
    md: {
      shadowColor: '#6aaa83',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.14,
      shadowRadius: 14,
      elevation: 4,
    },
    lg: {
      shadowColor: '#6aaa83',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.18,
      shadowRadius: 24,
      elevation: 8,
    },
  },
};

export const FIELD_COLORS = {
  Physics:           '#5b8fd9',
  Mathematics:       '#9b6ed6',
  Biology:           '#3daa72',
  'Computer Science':'#3aa8c5',
  Chemistry:         '#d4a030',
  Neuroscience:      '#d06080',
  Astronomy:         '#5bbdd4',
  Economics:         '#8ab840',
  Philosophy:        '#d0834a',
  Psychology:        '#c07ab0',
};

export const FIELD_ICONS = {
  Physics:           'planet',
  Mathematics:       'calculator',
  Biology:           'leaf',
  'Computer Science':'code-slash',
  Chemistry:         'flask',
  Neuroscience:      'pulse',
  Astronomy:         'planet-outline',
  Economics:         'trending-up',
  Philosophy:        'help-circle',
  Psychology:        'person',
};

export const DIFFICULTY_LABELS = ['', 'Beginner', 'Easy', 'Intermediate', 'Advanced', 'Expert'];

const darkColors = {
  background:   '#0d1f15',
  surface:      '#152a1c',
  surfaceAlt:   '#1c3626',
  primary:      '#6aaa83',
  primaryLight: '#192e21',
  primaryDark:  '#8ecba5',
  secondary:    '#62c295',
  success:      '#3d9e6a',
  successLight: '#0c2217',
  warning:      '#d4a030',
  warningLight: '#221a06',
  error:        '#d95565',
  errorLight:   '#22101a',
  text:         '#e8f5ee',
  textSecondary:'#8ecba5',
  textTertiary: '#5a8a70',
  border:       '#1e3828',
  divider:      '#192e21',
};

export function getTheme(isDark = false) {
  return {
    ...theme,
    colors: isDark ? darkColors : theme.colors,
    shadow: isDark ? {
      sm: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.35, shadowRadius: 6,  elevation: 2 },
      md: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.45, shadowRadius: 14, elevation: 4 },
      lg: { shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.55, shadowRadius: 24, elevation: 8 },
    } : theme.shadow,
  };
}
