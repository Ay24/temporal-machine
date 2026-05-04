/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        analog: ['"Courier Prime"', 'monospace'],
        crt: ['"VT323"', 'monospace'],
        skeu: ['"Trebuchet MS"', 'sans-serif'],
        flat: ['"Helvetica Neue"', 'Arial', 'sans-serif'],
        modern: ['"Inter"', 'sans-serif'],
        glass: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'film-grain': 'filmGrain 0.5s steps(1) infinite',
        'scan-line': 'scanLine 8s linear infinite',
        'flicker': 'flicker 0.15s infinite',
        'glitch': 'glitch 0.3s steps(2) infinite',
        'vhs-roll': 'vhsRoll 0.4s ease-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        filmGrain: {
          '0%': { backgroundPosition: '0% 0%' },
          '10%': { backgroundPosition: '-5% -5%' },
          '20%': { backgroundPosition: '10% 10%' },
          '30%': { backgroundPosition: '-15% 5%' },
          '40%': { backgroundPosition: '5% -10%' },
          '50%': { backgroundPosition: '-5% 15%' },
          '60%': { backgroundPosition: '15% 5%' },
          '70%': { backgroundPosition: '0% 10%' },
          '80%': { backgroundPosition: '-10% 5%' },
          '90%': { backgroundPosition: '5% -5%' },
          '100%': { backgroundPosition: '0% 0%' },
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        },
        glitch: {
          '0%': { transform: 'translate(0)', filter: 'hue-rotate(0deg)' },
          '25%': { transform: 'translate(-3px, 2px)', filter: 'hue-rotate(90deg)' },
          '50%': { transform: 'translate(3px, -2px)', filter: 'hue-rotate(180deg)' },
          '75%': { transform: 'translate(-1px, 1px)', filter: 'hue-rotate(270deg)' },
          '100%': { transform: 'translate(0)', filter: 'hue-rotate(360deg)' },
        },
        vhsRoll: {
          '0%': { transform: 'scaleY(1) skewX(0deg)', filter: 'brightness(2)' },
          '30%': { transform: 'scaleY(1.05) skewX(-3deg)', filter: 'brightness(0.3) hue-rotate(180deg)' },
          '60%': { transform: 'scaleY(0.97) skewX(2deg)', filter: 'brightness(1.5)' },
          '100%': { transform: 'scaleY(1) skewX(0deg)', filter: 'brightness(1)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px var(--era-accent)' },
          '50%': { boxShadow: '0 0 40px var(--era-accent), 0 0 80px var(--era-accent)' },
        },
      },
    },
  },
  plugins: [],
}
