/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@relume_io/relume-ui/dist/**/*.{js,ts,jsx,tsx}"
  ],
  presets: [require("@relume_io/relume-tailwind")],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'Poppins', 'sans-serif'],
      },
      colors: {
        navy: {
          50: '#E6E9F0',
          100: '#C2C9DB',
          200: '#9BA5C4',
          300: '#7481AD',
          400: '#57679C',
          500: '#3A4D8B',
          600: '#344683',
          700: '#2C3D78',
          800: '#25346E',
          900: '#1A2B5E',
          950: '#0F1C4D',
        },
        accent: {
          blue: '#3B82F6',
          green: '#22C55E',
          red: '#EF4444',
        }
      },
      maxWidth: {
        '8xl': '88rem',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
