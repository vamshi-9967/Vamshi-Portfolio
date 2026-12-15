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
          bg: '#0B0F17',
          secondary: '#111827',
          card: '#151C2B',
          'card-hover': '#1C263A',
          border: 'rgba(255, 255, 255, 0.08)',
        },
        brand: {
          bg: '#0B0F17',
          elevated: '#111827',
          card: '#151C2B',
          button: '#2563EB',
          'button-hover': '#1D4ED8',
          accent: '#0EA5E9',
          heading: '#F8FAFC',
          paragraph: '#94A3B8',
          border: 'rgba(255, 255, 255, 0.08)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        heading: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glow-violet': '0 0 25px -5px rgba(37, 99, 235, 0.45)',
        'glow-cyan': '0 0 25px -5px rgba(14, 165, 233, 0.45)',
        'card-glow': '0 8px 32px 0 rgba(0, 0, 0, 0.45)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(to right, #2563EB, #3B82F6, #0EA5E9)',
        'brand-gradient-hover': 'linear-gradient(to right, #1D4ED8, #2563EB, #0284C7)',
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
