/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#03050a',
          900: '#060a14',
          850: '#0a1020',
          800: '#0f172b',
          700: '#16223c',
        },
        cyan: {
          neural: '#00e5ff',
          soft: '#67f0ff',
        },
        electric: {
          blue: '#3b82f6',
          pulse: '#2563eb',
        },
        ultra: {
          violet: '#7c5cff',
          soft: '#a78bfa',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 4s linear infinite',
        'float': 'float 7s ease-in-out infinite',
        'spin-slow': 'spin 28s linear infinite',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '15%': { opacity: '0.8' },
          '85%': { opacity: '0.8' },
          '100%': { transform: 'translateY(100vh)', opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundImage: {
        'neural-radial':
          'radial-gradient(ellipse at 70% 40%, rgba(0, 229, 255, 0.12), transparent 55%), radial-gradient(ellipse at 25% 75%, rgba(124, 92, 255, 0.10), transparent 50%)',
      },
    },
  },
  plugins: [],
};
