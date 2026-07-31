/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bgWhite: '#FAFAFA',
        premiumBlack: '#0B0B0B',
        deepBurgundy: '#5A1015',
        luxuryGold: '#C9A227',
        luxuryGoldHover: '#E5C158',
        softCream: '#F8F4ED',
        goldAccent: '#D4AF37',
        darkSurface: '#121212',
        darkCard: '#171717',
      },
      fontFamily: {
        heading: ['"Cormorant Garamond"', 'serif'],
        body: ['"Manrope"', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '8px',
        sm: '6px',
        md: '8px',
        lg: '10px',
        xl: '10px',
      },
      boxShadow: {
        goldGlow: '0 0 25px rgba(201, 162, 39, 0.25)',
        goldGlowStrong: '0 0 35px rgba(201, 162, 39, 0.45)',
        burgundyGlow: '0 0 30px rgba(90, 16, 21, 0.35)',
        luxuryDark: '0 20px 40px rgba(0, 0, 0, 0.7)',
        luxuryLight: '0 15px 35px rgba(11, 11, 11, 0.08)',
      },
      keyframes: {
        goldSweep: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        smokeRise: {
          '0%': { opacity: '0.2', transform: 'translateY(0) scale(1)' },
          '50%': { opacity: '0.5', transform: 'translateY(-20px) scale(1.1)' },
          '100%': { opacity: '0.2', transform: 'translateY(0) scale(1)' },
        }
      },
      animation: {
        goldSweep: 'goldSweep 2.5s infinite',
        floatSlow: 'floatSlow 5s ease-in-out infinite',
        smokeRise: 'smokeRise 8s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
