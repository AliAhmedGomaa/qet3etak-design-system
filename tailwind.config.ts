import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

/**
 * Qet3etak Design System — Tailwind Config
 * B2B Spare Parts · Shop Owner (mobile) + Admin Dashboard (desktop)
 */
export default {
  content: ['./src/**/*.{html,ts}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Brand — Deep Slate Navy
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
        // Actions / in-stock — Vibrant Emerald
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
        // Modern dark neutrals
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F8FAFC',
          raised: '#FFFFFF',
          sunken: '#F1F5F9',
          inverse: '#0F172A',
          glass: 'rgba(255, 255, 255, 0.72)',
          'glass-dark': 'rgba(15, 23, 42, 0.72)',
        },
        ink: {
          DEFAULT: '#0F172A',
          soft: '#334155',
          muted: '#64748B',
          faint: '#94A3B8',
          inverse: '#F8FAFC',
        },
        // Part authenticity / stock status
        status: {
          original: {
            DEFAULT: '#10B880',
            bg: '#ECFDF6',
            border: '#A7F3D4',
            text: '#074A35',
          },
          copy: {
            DEFAULT: '#3B82F6',
            bg: '#EFF6FF',
            border: '#BFDBFE',
            text: '#1E3A8A',
          },
          danger: {
            DEFAULT: '#EF4444',
            bg: '#FEF2F2',
            border: '#FECACA',
            text: '#991B1B',
          },
          warning: {
            DEFAULT: '#F59E0B',
            bg: '#FFFBEB',
            border: '#FDE68A',
            text: '#92400E',
          },
          neutral: {
            DEFAULT: '#64748B',
            bg: '#F1F5F9',
            border: '#E2E8F0',
            text: '#334155',
          },
        },
        border: {
          DEFAULT: '#E2E8F0',
          strong: '#CBD5E1',
          focus: '#10B880',
        },
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
        display: [
          '"Plus Jakarta Sans"',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.02em' }],
        display: ['2.25rem', { lineHeight: '2.5rem', fontWeight: '700' }],
        metric: ['1.75rem', { lineHeight: '2.25rem', fontWeight: '700' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        'safe-b': 'env(safe-area-inset-bottom)',
        'nav-h': '4rem', // 64px sticky bottom nav
        'sidebar': '16rem',
        'sidebar-sm': '4.5rem',
      },
      minHeight: {
        tap: '3rem', // 48px touch target
      },
      minWidth: {
        tap: '3rem',
      },
      borderRadius: {
        '4xl': '2rem',
        sheet: '1.25rem',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 12px rgba(15, 23, 42, 0.06)',
        card: '0 1px 3px rgba(15, 23, 42, 0.05), 0 8px 24px rgba(15, 23, 42, 0.06)',
        glass:
          '0 8px 32px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.4)',
        metric:
          '0 1px 2px rgba(15, 23, 42, 0.04), 0 12px 28px rgba(15, 23, 42, 0.07)',
        nav: '0 -4px 24px rgba(15, 23, 42, 0.08)',
        sheet: '0 -8px 40px rgba(15, 23, 42, 0.16)',
        focus: '0 0 0 3px rgba(16, 184, 128, 0.35)',
        toast: '0 10px 40px rgba(15, 23, 42, 0.14)',
      },
      backdropBlur: {
        glass: '16px',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        250: '250ms',
        350: '350ms',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'sheet-in': {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        'toast-in': {
          '0%': { opacity: '0', transform: 'translateY(8px) scale(0.96)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
      },
      animation: {
        'fade-in': 'fade-in 200ms ease-out',
        'slide-up': 'slide-up 300ms cubic-bezier(0.22, 1, 0.36, 1)',
        'sheet-in': 'sheet-in 350ms cubic-bezier(0.22, 1, 0.36, 1)',
        'toast-in': 'toast-in 280ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        shimmer: 'shimmer 1.6s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 1.5s ease-in-out infinite',
      },
      zIndex: {
        nav: '40',
        sheet: '50',
        toast: '60',
        overlay: '45',
      },
    },
  },
  plugins: [
    plugin(({ addComponents, addUtilities, theme }) => {
      addUtilities({
        '.tap-target': {
          minHeight: theme('minHeight.tap'),
          minWidth: theme('minWidth.tap'),
        },
        '.glass': {
          backgroundColor: theme('colors.surface.glass'),
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
        },
        '.glass-dark': {
          backgroundColor: theme('colors.surface.glass-dark'),
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
        },
        '.text-balance': {
          textWrap: 'balance',
        },
      });

      addComponents({
        /* ——— Buttons ——— */
        '.btn': {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          minHeight: '3rem',
          paddingInline: '1.25rem',
          borderRadius: '0.75rem',
          fontSize: '0.875rem',
          fontWeight: '600',
          letterSpacing: '-0.01em',
          transitionProperty: 'color, background-color, box-shadow, transform',
          transitionDuration: '200ms',
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          cursor: 'pointer',
          userSelect: 'none',
          '&:active': { transform: 'scale(0.98)' },
          '&:disabled': { opacity: '0.5', cursor: 'not-allowed', transform: 'none' },
          '&:focus-visible': {
            outline: 'none',
            boxShadow: theme('boxShadow.focus'),
          },
        },
        '.btn-primary': {
          backgroundColor: theme('colors.accent.DEFAULT'),
          color: '#FFFFFF',
          '&:hover': { backgroundColor: theme('colors.accent.600') },
        },
        '.btn-secondary': {
          backgroundColor: theme('colors.brand.DEFAULT'),
          color: '#FFFFFF',
          '&:hover': { backgroundColor: theme('colors.brand.700') },
        },
        '.btn-ghost': {
          backgroundColor: 'transparent',
          color: theme('colors.ink.soft'),
          '&:hover': { backgroundColor: theme('colors.surface.sunken') },
        },
        '.btn-outline': {
          backgroundColor: 'transparent',
          color: theme('colors.brand.DEFAULT'),
          boxShadow: `inset 0 0 0 1.5px ${theme('colors.border.strong')}`,
          '&:hover': { backgroundColor: theme('colors.surface.muted') },
        },

        /* ——— Cards ——— */
        '.card': {
          backgroundColor: theme('colors.surface.DEFAULT'),
          borderRadius: '1rem',
          boxShadow: theme('boxShadow.card'),
          border: `1px solid ${theme('colors.border.DEFAULT')}`,
        },
        '.card-interactive': {
          backgroundColor: theme('colors.surface.DEFAULT'),
          borderRadius: '1rem',
          boxShadow: theme('boxShadow.card'),
          border: `1px solid ${theme('colors.border.DEFAULT')}`,
          transitionProperty: 'box-shadow, transform, border-color',
          transitionDuration: '200ms',
          cursor: 'pointer',
          '&:hover': {
            boxShadow: theme('boxShadow.metric'),
            borderColor: theme('colors.border.strong'),
          },
          '&:active': { transform: 'scale(0.99)' },
        },
        '.metric-card': {
          backgroundColor: theme('colors.surface.glass'),
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderRadius: '1rem',
          padding: '1.25rem 1.5rem',
          boxShadow: theme('boxShadow.metric'),
          border: `1px solid rgba(226, 232, 240, 0.8)`,
        },

        /* ——— Status badges ——— */
        '.badge': {
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.375rem',
          padding: '0.25rem 0.625rem',
          borderRadius: '9999px',
          fontSize: '0.6875rem',
          fontWeight: '600',
          letterSpacing: '0.02em',
          lineHeight: '1.25rem',
          whiteSpace: 'nowrap',
          border: '1px solid transparent',
          transition: 'background-color 200ms ease, color 200ms ease',
        },
        '.badge-original': {
          backgroundColor: theme('colors.status.original.bg'),
          color: theme('colors.status.original.text'),
          borderColor: theme('colors.status.original.border'),
        },
        '.badge-copy': {
          backgroundColor: theme('colors.status.copy.bg'),
          color: theme('colors.status.copy.text'),
          borderColor: theme('colors.status.copy.border'),
        },
        '.badge-oos': {
          backgroundColor: theme('colors.status.danger.bg'),
          color: theme('colors.status.danger.text'),
          borderColor: theme('colors.status.danger.border'),
        },
        '.badge-warning': {
          backgroundColor: theme('colors.status.warning.bg'),
          color: theme('colors.status.warning.text'),
          borderColor: theme('colors.status.warning.border'),
        },
        '.badge-neutral': {
          backgroundColor: theme('colors.status.neutral.bg'),
          color: theme('colors.status.neutral.text'),
          borderColor: theme('colors.status.neutral.border'),
        },

        /* ——— Search ——— */
        '.search-field': {
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          width: '100%',
        },
        '.search-input': {
          width: '100%',
          minHeight: '3rem',
          paddingLeft: '2.75rem',
          paddingRight: '2.75rem',
          borderRadius: '0.75rem',
          backgroundColor: theme('colors.surface.sunken'),
          border: `1px solid ${theme('colors.border.DEFAULT')}`,
          color: theme('colors.ink.DEFAULT'),
          fontSize: '0.9375rem',
          transition: 'border-color 200ms ease, box-shadow 200ms ease, background-color 200ms ease',
          '&::placeholder': { color: theme('colors.ink.faint') },
          '&:hover': { backgroundColor: theme('colors.surface.DEFAULT') },
          '&:focus': {
            outline: 'none',
            backgroundColor: theme('colors.surface.DEFAULT'),
            borderColor: theme('colors.accent.DEFAULT'),
            boxShadow: theme('boxShadow.focus'),
          },
        },
        '.search-clear': {
          position: 'absolute',
          right: '0.5rem',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '2rem',
          height: '2rem',
          borderRadius: '9999px',
          color: theme('colors.ink.muted'),
          transition: 'background-color 150ms ease, color 150ms ease',
          '&:hover': {
            backgroundColor: theme('colors.brand.100'),
            color: theme('colors.ink.DEFAULT'),
          },
        },

        /* ——— Skeleton ——— */
        '.skeleton': {
          borderRadius: '0.5rem',
          backgroundImage:
            'linear-gradient(90deg, #E2E8F0 0%, #F1F5F9 50%, #E2E8F0 100%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 1.6s ease-in-out infinite',
        },
        '.skeleton-text': {
          height: '0.875rem',
          borderRadius: '0.375rem',
          backgroundImage:
            'linear-gradient(90deg, #E2E8F0 0%, #F1F5F9 50%, #E2E8F0 100%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 1.6s ease-in-out infinite',
        },
        '.skeleton-avatar': {
          borderRadius: '9999px',
          backgroundImage:
            'linear-gradient(90deg, #E2E8F0 0%, #F1F5F9 50%, #E2E8F0 100%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 1.6s ease-in-out infinite',
        },

        /* ——— Shop: sticky bottom nav ——— */
        '.bottom-nav': {
          position: 'fixed',
          bottom: '0',
          insetInline: '0',
          zIndex: theme('zIndex.nav'),
          display: 'flex',
          alignItems: 'stretch',
          minHeight: '4rem',
          paddingBottom: 'env(safe-area-inset-bottom)',
          backgroundColor: theme('colors.surface.glass'),
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderTop: `1px solid ${theme('colors.border.DEFAULT')}`,
          boxShadow: theme('boxShadow.nav'),
        },
        '.bottom-nav-item': {
          flex: '1 1 0%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.125rem',
          minHeight: '3rem',
          padding: '0.5rem',
          fontSize: '0.6875rem',
          fontWeight: '500',
          color: theme('colors.ink.muted'),
          transition: 'color 200ms ease',
          '&:active': { transform: 'scale(0.96)' },
        },
        '.bottom-nav-item-active': {
          color: theme('colors.accent.DEFAULT'),
          fontWeight: '600',
        },

        /* ——— Shop: bottom sheet ——— */
        '.sheet-overlay': {
          position: 'fixed',
          inset: '0',
          zIndex: theme('zIndex.overlay'),
          backgroundColor: 'rgba(15, 23, 42, 0.45)',
          animation: 'fade-in 200ms ease-out',
        },
        '.bottom-sheet': {
          position: 'fixed',
          bottom: '0',
          insetInline: '0',
          zIndex: theme('zIndex.sheet'),
          maxHeight: '85vh',
          overflowY: 'auto',
          backgroundColor: theme('colors.surface.DEFAULT'),
          borderTopLeftRadius: theme('borderRadius.sheet'),
          borderTopRightRadius: theme('borderRadius.sheet'),
          boxShadow: theme('boxShadow.sheet'),
          padding: '1rem 1.25rem calc(1.5rem + env(safe-area-inset-bottom))',
          animation: 'sheet-in 350ms cubic-bezier(0.22, 1, 0.36, 1)',
        },
        '.sheet-handle': {
          width: '2.5rem',
          height: '0.25rem',
          marginInline: 'auto',
          marginBottom: '1rem',
          borderRadius: '9999px',
          backgroundColor: theme('colors.brand.200'),
        },

        /* ——— Admin: sidebar ——— */
        '.sidebar': {
          display: 'flex',
          flexDirection: 'column',
          width: theme('spacing.sidebar'),
          minHeight: '100vh',
          backgroundColor: theme('colors.brand.DEFAULT'),
          color: theme('colors.ink.inverse'),
          padding: '1.25rem 0.75rem',
        },
        '.sidebar-link': {
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          minHeight: '2.75rem',
          paddingInline: '0.875rem',
          borderRadius: '0.625rem',
          fontSize: '0.875rem',
          fontWeight: '500',
          color: 'rgba(248, 250, 252, 0.7)',
          transition: 'background-color 150ms ease, color 150ms ease',
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            color: '#F8FAFC',
          },
        },
        '.sidebar-link-active': {
          backgroundColor: 'rgba(16, 184, 128, 0.18)',
          color: '#FFFFFF',
          boxShadow: 'inset 3px 0 0 #10B880',
        },

        /* ——— Admin: data table ——— */
        '.data-table': {
          width: '100%',
          borderCollapse: 'separate',
          borderSpacing: '0',
          fontSize: '0.8125rem',
        },
        '.data-table th': {
          position: 'sticky',
          top: '0',
          zIndex: '1',
          backgroundColor: theme('colors.surface.muted'),
          color: theme('colors.ink.muted'),
          fontWeight: '600',
          fontSize: '0.6875rem',
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
          textAlign: 'left',
          padding: '0.625rem 1rem',
          borderBottom: `1px solid ${theme('colors.border.DEFAULT')}`,
          whiteSpace: 'nowrap',
        },
        '.data-table td': {
          padding: '0.75rem 1rem',
          borderBottom: `1px solid ${theme('colors.border.DEFAULT')}`,
          color: theme('colors.ink.soft'),
          verticalAlign: 'middle',
        },
        '.data-table tbody tr': {
          transition: 'background-color 120ms ease',
          '&:hover': { backgroundColor: theme('colors.surface.muted') },
        },

        /* ——— Toast ——— */
        '.toast': {
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.75rem',
          minWidth: '18rem',
          maxWidth: '24rem',
          padding: '0.875rem 1rem',
          borderRadius: '0.875rem',
          backgroundColor: theme('colors.brand.DEFAULT'),
          color: '#F8FAFC',
          boxShadow: theme('boxShadow.toast'),
          animation: 'toast-in 280ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        },
        '.toast-success': {
          backgroundColor: theme('colors.accent.700'),
        },
        '.toast-error': {
          backgroundColor: '#991B1B',
        },
        '.toast-info': {
          backgroundColor: theme('colors.brand.700'),
        },
      });
    }),
  ],
} satisfies Config;
