import { Platform } from 'react-native';

export const colors = {
  primary50: '#E8FBFF',
  primary100: '#CBF4FC',
  primary200: '#9FEAF7',
  primary300: '#6FDCF0',
  primary400: '#38C8E6',
  primary500: '#14B2D8',
  primary600: '#0E97BE',
  primary700: '#0B83A6',
  primary800: '#0A6682',
  accent50: '#FFF0FB',
  accent100: '#FFDAF4',
  accent200: '#FFBEEC',
  accent300: '#FF9DE6',
  accent400: '#FD6FD6',
  accent500: '#F546C4',
  accent700: '#B12686',
  neutral0: '#FFFFFF',
  neutral50: '#F4FAFC',
  neutral100: '#EAF1F4',
  neutral200: '#DCE7EB',
  neutral300: '#C4D5DA',
  neutral400: '#9DB2B9',
  neutral500: '#748A91',
  neutral600: '#556A71',
  neutral700: '#3B4F55',
  neutral800: '#28383D',
  neutral900: '#1A2A2F',
  red100: '#FFE3E4',
  red500: '#F2545B',
  red600: '#D63A41',
  green100: '#D6F7E5',
  green500: '#1FBE76',
  green600: '#149860',
  amber100: '#FFF1D0',
  amber500: '#F7A81E',
  amber600: '#D98911',
  background: '#F4FAFC',
  surface: '#FFFFFF',
  surfaceSubtle: '#E8FBFF',
  surfaceSunken: '#EAF1F4',
  textPrimary: '#1A2A2F',
  textSecondary: '#556A71',
  textTertiary: '#748A91',
  border: '#DCE7EB',
  borderStrong: '#C4D5DA',
};

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  14: 56,
  16: 64,
  screenGutter: 20,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const typography = {
  family: Platform.select({
    web: 'Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Malgun Gothic", system-ui, sans-serif',
    default: undefined,
  }),
  display: { fontSize: 34, lineHeight: 40, fontWeight: '700' as const },
  h1: { fontSize: 26, lineHeight: 33, fontWeight: '700' as const },
  h2: { fontSize: 21, lineHeight: 27, fontWeight: '700' as const },
  h3: { fontSize: 17, lineHeight: 24, fontWeight: '700' as const },
  body: { fontSize: 15, lineHeight: 24, fontWeight: '500' as const },
  bodySmall: { fontSize: 13, lineHeight: 20, fontWeight: '500' as const },
  label: { fontSize: 14, lineHeight: 18, fontWeight: '700' as const },
  caption: { fontSize: 12, lineHeight: 17, fontWeight: '500' as const },
};

export const shadows = {
  subtle: {
    shadowColor: '#1C5667',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  floating: {
    shadowColor: '#1C5667',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
};

export const theme = {
  colors,
  spacing,
  radius,
  typography,
  shadows,
};
