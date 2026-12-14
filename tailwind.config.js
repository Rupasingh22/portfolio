/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#04060e',
          900: '#070b16',
          850: '#0b1120',
          800: '#10182d',
        },
        gold: {
          300: '#fde68a',
          400: '#fbbf24',
          500: '#f59e0b',
        },
        cyanx: {
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
        },
      },
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'radial-glow':
          'radial-gradient(circle at center, rgba(34, 211, 238, 0.14) 0%, transparent 65%)',
        'gold-glow':
          'radial-gradient(circle at center, rgba(251, 191, 36, 0.12) 0%, transparent 65%)',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0, 0, 0, 0.45)',
        'glow-cyan': '0 0 30px rgba(34, 211, 238, 0.22)',
        'glow-gold': '0 0 30px rgba(251, 191, 36, 0.18)',
      },
    },
  },
  plugins: [],
};
