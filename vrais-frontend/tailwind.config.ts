import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Holy Trinity Font Stack
      fontFamily: {
        // Headlines - Bold, edgy, sharp
        display: ['var(--font-clash)', 'Clash Display', 'sans-serif'],
        // Body & UI - Clean, premium, functional
        sans: ['var(--font-satoshi)', 'Satoshi', 'sans-serif'],
        // Accents & Metadata - Technical, precise
        mono: ['var(--font-jetbrains)', 'JetBrains Mono', 'monospace'],
      },
      // Brand Colors - Artistic Pastel Theme
      colors: {
        // Primary Pastels
        lilac: '#D8B4FE',
        mint: '#9AF6E4',
        sky: '#BAE6FD',
        // Supporting Pastels
        peach: '#FECACA',
        butter: '#FEF08A',
        blush: '#FECDD3',
        // Dark Accents
        deep: '#1E1B4B',
        ink: '#1E1B4B',
        charcoal: '#334155',
        // Text Colors (Light Mode)
        'text-primary': '#1E1B4B',
        'text-secondary': '#475569',
        'text-muted': '#64748B',
      },
      // Generous spacing for "breathing room"
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
      },
      // Letter spacing presets
      letterSpacing: {
        'tighter': '-0.04em',
        'tight': '-0.02em',
        'snug': '-0.01em',
        'wide': '0.05em',
        'wider': '0.1em',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient-x': 'gradient-x 15s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'gradient-x': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center',
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center',
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;

