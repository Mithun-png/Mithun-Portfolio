/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        crimson: {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#ff4d6d',
          500: '#ef233c',
          600: '#d90429',
          700: '#b70923',
          800: '#8d0801',
          900: '#590d22',
        },
        noir: {
          950: '#000000',
          900: '#050505',
          850: '#0a0a0c',
          800: '#121216',
          750: '#18181f',
          700: '#22222b',
        },
        slate: {
          950: '#000000',
          900: '#08080c',
          850: '#0f0f14',
          800: '#18181f',
          700: '#272732',
        }
      },
      fontFamily: {
        manrope: ['"Manrope"', 'sans-serif'],
        inter: ['"Inter"', 'sans-serif'],
        sans: ['"Inter"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'neon-red': '0 0 30px -5px rgba(239, 35, 60, 0.4)',
        'neon-red-lg': '0 0 45px -5px rgba(239, 35, 60, 0.65)',
        'glass-card': '0 8px 32px 0 rgba(0, 0, 0, 0.7)',
        'noir-card': '0 0 25px rgba(239, 35, 60, 0.15)',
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

