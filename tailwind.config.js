/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#090D16',
          card: '#0F172A',
          border: '#1E293B',
          muted: '#94A3B8'
        },
        brand: {
          cyan: '#38BDF8',
          blue: '#2563EB',
          indigo: '#6366F1',
          purple: '#8B5CF6',
          emerald: '#10B981'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 3s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px -5px rgba(56, 189, 248, 0.4), 0 0 35px -10px rgba(139, 92, 246, 0.3)' },
          '100%': { boxShadow: '0 0 35px 2px rgba(56, 189, 248, 0.6), 0 0 50px 0px rgba(139, 92, 246, 0.5)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      }
    },
  },
  plugins: [],
}
