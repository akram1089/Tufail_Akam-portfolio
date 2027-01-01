/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  // Dark is the default; `.light` is the opt-in class the dock toggle sets.
  darkMode: ['class', '.light *'],
  theme: {
    extend: {
      colors: {
        page: 'rgb(var(--page) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
        'card-elev': 'rgb(var(--card-elev) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        mono: ['ui-monospace', 'SFMono-Regular', 'Consolas', 'Liberation Mono', 'monospace'],
      },
      // Fluid, five steps.
      fontSize: {
        display: ['clamp(2.6rem, 7.2vw, 4.75rem)', { lineHeight: '1.03', letterSpacing: '-0.035em' }],
        h2: ['clamp(1.875rem, 3.8vw, 2.6rem)', { lineHeight: '1.12', letterSpacing: '-0.025em' }],
        h3: ['clamp(1.125rem, 1.7vw, 1.325rem)', { lineHeight: '1.3', letterSpacing: '-0.015em' }],
        lead: ['clamp(1.0625rem, 1.4vw, 1.1875rem)', { lineHeight: '1.65' }],
        base: ['1rem', { lineHeight: '1.68' }],
        sm: ['0.875rem', { lineHeight: '1.58' }],
      },
      maxWidth: {
        page: '72rem',
        prose: '68ch',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
