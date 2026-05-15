import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        // Clash Display — geometric, confident, sporty. Feels editorial not techy.
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Clash Display', 'sans-serif'],
        bebas: ['"Bebas Neue"', 'sans-serif'],
      },
      colors: {
        teal: {
          400: '#29D4C8',
          500: '#1ABCB0',
          600: '#0F9990',
        },
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      animation: {
        'float': 'float 5s ease-in-out infinite',
        'spin-slow': 'spin-slow 18s linear infinite',
        'marquee': 'marquee 28s linear infinite',
        'fadeInUp': 'fadeInUp 0.7s cubic-bezier(0.22,1,0.36,1) both',
        'slideInLeft': 'slideInLeft 0.7s cubic-bezier(0.22,1,0.36,1) both',
        'slideInRight': 'slideInRight 0.7s cubic-bezier(0.22,1,0.36,1) both',
        'scaleIn': 'scaleIn 0.6s cubic-bezier(0.22,1,0.36,1) both',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          from: { opacity: '0', transform: 'translateX(-36px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          from: { opacity: '0', transform: 'translateX(36px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.9)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
export default config