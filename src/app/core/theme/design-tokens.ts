/**
 * Qet3etak Design Tokens — TypeScript mirror of Tailwind theme.
 * Use in Angular components for dynamic styles, charts, and programmatic UI.
 */

export const palette = {
  brand: {
    DEFAULT: '#0F172A',
    50: '#F1F5F9',
    100: '#E2E8F0',
    200: '#CBD5E1',
    300: '#94A3B8',
    400: '#64748B',
    500: '#475569',
    600: '#334155',
    700: '#1E293B',
    800: '#0F172A',
    900: '#0B1220',
    950: '#070B14',
  },
  accent: {
    DEFAULT: '#10B880',
    50: '#ECFDF6',
    100: '#D1FAE8',
    200: '#A7F3D4',
    300: '#6EE7B7',
    400: '#34D399',
    500: '#10B880',
    600: '#0D9A6A',
    700: '#0B7A55',
    800: '#095C41',
    900: '#074A35',
  },
  surface: {
    DEFAULT: '#FFFFFF',
    muted: '#F8FAFC',
    raised: '#FFFFFF',
    sunken: '#F1F5F9',
    inverse: '#0F172A',
  },
  ink: {
    DEFAULT: '#0F172A',
    soft: '#334155',
    muted: '#64748B',
    faint: '#94A3B8',
    inverse: '#F8FAFC',
  },
} as const;

/** Part authenticity & stock status — maps to `.badge-*` utility classes */
export const statusTokens = {
  original: {
    label: 'Original 100%',
    class: 'badge badge-original',
    color: '#10B880',
    bg: '#ECFDF6',
    text: '#074A35',
  },
  highCopy: {
    label: 'High Copy',
    class: 'badge badge-copy',
    color: '#3B82F6',
    bg: '#EFF6FF',
    text: '#1E3A8A',
  },
  outOfStock: {
    label: 'Out of Stock',
    class: 'badge badge-oos',
    color: '#EF4444',
    bg: '#FEF2F2',
    text: '#991B1B',
  },
  warning: {
    label: 'Low Stock',
    class: 'badge badge-warning',
    color: '#F59E0B',
    bg: '#FFFBEB',
    text: '#92400E',
  },
  neutral: {
    label: 'Unknown',
    class: 'badge badge-neutral',
    color: '#64748B',
    bg: '#F1F5F9',
    text: '#334155',
  },
} as const;

export type StatusKey = keyof typeof statusTokens;

/** Touch / layout constants for Shop Owner (mobile) + Admin (desktop) */
export const layout = {
  /** Minimum tap target — WCAG / Material guidance */
  tapTargetPx: 48,
  bottomNavHeightPx: 64,
  sidebarWidthPx: 256,
  sidebarCollapsedPx: 72,
  sheetMaxHeightVh: 85,
} as const;

export const typography = {
  fontSans: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
  fontMono: '"IBM Plex Mono", ui-monospace, monospace',
} as const;

export const shadows = {
  soft: '0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 12px rgba(15, 23, 42, 0.06)',
  card: '0 1px 3px rgba(15, 23, 42, 0.05), 0 8px 24px rgba(15, 23, 42, 0.06)',
  glass:
    '0 8px 32px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.4)',
  metric:
    '0 1px 2px rgba(15, 23, 42, 0.04), 0 12px 28px rgba(15, 23, 42, 0.07)',
  focus: '0 0 0 3px rgba(16, 184, 128, 0.35)',
  toast: '0 10px 40px rgba(15, 23, 42, 0.14)',
} as const;

/** CSS class presets for Angular `[class]` / `[ngClass]` bindings */
export const uiClasses = {
  btn: {
    base: 'btn',
    primary: 'btn btn-primary',
    secondary: 'btn btn-secondary',
    ghost: 'btn btn-ghost',
    outline: 'btn btn-outline',
  },
  card: {
    base: 'card',
    interactive: 'card-interactive',
    metric: 'metric-card',
  },
  layout: {
    bottomNav: 'bottom-nav',
    bottomNavItem: 'bottom-nav-item',
    bottomNavItemActive: 'bottom-nav-item bottom-nav-item-active',
    sheetOverlay: 'sheet-overlay',
    bottomSheet: 'bottom-sheet',
    sheetHandle: 'sheet-handle',
    sidebar: 'sidebar',
    sidebarLink: 'sidebar-link',
    sidebarLinkActive: 'sidebar-link sidebar-link-active',
    dataTable: 'data-table',
  },
  feedback: {
    skeleton: 'skeleton',
    skeletonText: 'skeleton-text',
    skeletonAvatar: 'skeleton-avatar',
    toast: 'toast',
    toastSuccess: 'toast toast-success',
    toastError: 'toast toast-error',
    toastInfo: 'toast toast-info',
  },
  search: {
    field: 'search-field',
    input: 'search-input',
    clear: 'search-clear',
  },
} as const;

export function statusClass(key: StatusKey): string {
  return statusTokens[key].class;
}

export function statusLabel(key: StatusKey): string {
  return statusTokens[key].label;
}
