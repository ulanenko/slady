import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'forge': {
          50: '#fef7ee',
          100: '#fdecd7',
          200: '#fad5ae',
          300: '#f6b87a',
          400: '#f19144',
          500: '#ed7420',
          600: '#de5a16',
          700: '#b84314',
          800: '#933618',
          900: '#772f17',
          950: '#40150a',
        },
        'slate': {
          850: '#172033',
          950: '#0c1322',
        },
        'cream': {
          50: '#fdfcfa',
          100: '#f9f5ef',
          200: '#f0e8db',
          300: '#e5d8c4',
          400: '#d4c4a8',
        },
        'sage': {
          50: '#f4f7f4',
          100: '#e8efe8',
          200: '#c8dcc8',
          300: '#a8c8a8',
          400: '#88b488',
          500: '#7a9f7a',
          600: '#5d8a5d',
          700: '#4a7a4a',
        },
        'terracotta': {
          50: '#fdf6f3',
          100: '#fae8e0',
          200: '#f5cdb8',
          300: '#edb08e',
          400: '#e8926a',
          500: '#d97750',
          600: '#c4613a',
          700: '#a34d2e',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
