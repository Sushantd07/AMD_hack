/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        healthcare: {
          blue: "#0A2540",
          teal: "#0D9488",
          light: "#F8FAFC",
          accent: "#F59E0B", // Mumbai Vibe Saffron
        },
        surface: {
          base: "#FFFFFF",
          low: "#F2F4F6",
          lowest: "#FFFFFF",
          high: "#E6E8EA",
          highest: "#E0E3E5",
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1.5rem',
        '2xl': '2rem',
      },
      boxShadow: {
        'premium': '0 12px 40px rgba(0, 51, 88, 0.06)',
      }
    },
  },
  plugins: [],
}
