/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          950: '#020617',
          900: '#0b1329',
          850: '#0f1b36',
          800: '#1e293b',
          700: '#334155',
        },
        green: {
          400: '#4ade80',
          500: '#22c55e',
        },
        emerald: {
          400: '#34d399',
          300: '#6ee7b7',
        },
        neon: {
          green: '#00ff66',
          cyan: '#22d3ee',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'neon-green': '0 0 30px -5px rgba(34, 197, 94, 0.4)',
        'neon-green-lg': '0 0 45px -5px rgba(34, 197, 94, 0.6)',
        'glass-card': '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
