/**
 * Design system tokens aligned with stitch_leanlog_fitness_os_app_ui/leanlog_design_system.md.
 * Centralized so every screen and component consumes consistent, theme-driven tokens.
 */

export const COLORS = {
  background: '#F8FAFC',
  onBackground: '#0F172A',
  surface: '#FFFFFF',
  onSurface: '#0F172A',
  surfaceSubtle: '#F1F5F9',
  onSurfaceSubtle: '#475569',
  onSurfaceMuted: '#64748B',
  border: '#E2E8F0',
  primary: '#0F766E',
  onPrimary: '#FFFFFF',
  primaryTint: '#F0FDFA',
  onPrimaryTint: '#0F766E',
  statusSuccess: '#16A34A',
  statusSuccessBg: '#F0FDF4',
  onStatusSuccessBg: '#15803D',
  statusWarning: '#D97706',
  statusWarningBg: '#FFFBEB',
  onStatusWarningBg: '#B45309',
  statusRecovery: '#EA580C',
  statusRecoveryBg: '#FFF7ED',
  onStatusRecoveryBg: '#C2410C',
  statusNeutral: '#64748B',
  statusNeutralBg: '#F1F5F9',
  onStatusNeutralBg: '#475569',
  infoBg: '#EFF6FF',
  onInfoBg: '#1D4ED8',
  danger: '#DC2626',
  dangerBg: '#FEF2F2',
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pageMargin: 16,
} as const;

export const RADII = {
  sm: 6,
  default: 10,
  md: 12,
  lg: 16,
  full: 9999,
} as const;

export const TYPOGRAPHY = {
  displaySm: {
    fontSize: 28,
    fontWeight: '700' as const,
    lineHeight: 34,
    letterSpacing: -0.5,
  },
  headlineLg: {
    fontSize: 22,
    fontWeight: '700' as const,
    lineHeight: 28,
    letterSpacing: -0.3,
  },
  headlineMd: {
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
    letterSpacing: -0.2,
  },
  titleMd: {
    fontSize: 15,
    fontWeight: '600' as const,
    lineHeight: 20,
    letterSpacing: -0.1,
  },
  titleSm: {
    fontSize: 13,
    fontWeight: '600' as const,
    lineHeight: 18,
    letterSpacing: 0,
  },
  bodyMd: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
    letterSpacing: 0,
  },
  bodySm: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
    letterSpacing: 0,
  },
  labelLg: {
    fontSize: 13,
    fontWeight: '600' as const,
    lineHeight: 18,
    letterSpacing: 0.1,
  },
  labelMd: {
    fontSize: 12,
    fontWeight: '500' as const,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
  labelSm: {
    fontSize: 11,
    fontWeight: '600' as const,
    lineHeight: 14,
    letterSpacing: 0.4,
  },
} as const;

export const TABULAR_NUMS_STYLE = {
  fontVariant: ['tabular-nums'] as ('tabular-nums')[],
};

export const THEME = {
  colors: COLORS,
  spacing: SPACING,
  radii: RADII,
  typography: TYPOGRAPHY,
  tabularNums: TABULAR_NUMS_STYLE,
} as const;

export type AppTheme = typeof THEME;
