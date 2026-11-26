/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#04120D',
          900: '#061B14',
          850: '#082019',
          800: '#0A241B',
          700: '#0D2D22',
          600: '#103528',
          500: '#14402F',
          400: '#1B4F3B',
        },
        emerald2: {
          600: '#00A96C',
          500: '#00C982',
          400: '#50E3A4',
          300: '#A3E6C5',
          200: '#C9F1DE',
        },
        ink: {
          DEFAULT: '#F0F7F2',
          soft: '#A5B9AD',
          faint: '#6E8679',
        },
        line: 'rgba(80, 227, 164, 0.16)',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        '7xl2': '80rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        'scan-line': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1400%)' },
        },
        'dash-flow': {
          to: { strokeDashoffset: '-24' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'marquee-x': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        'scan-line': 'scan-line 7s linear infinite',
        'dash-flow': 'dash-flow 1.2s linear infinite',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        blink: 'blink 1.1s step-end infinite',
        'spin-slow': 'spin-slow 24s linear infinite',
        marquee: 'marquee-x 32s linear infinite',
      },
    },
  },
  plugins: [],
};
