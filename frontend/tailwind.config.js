/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f9f3e8",
          100: "#f2e5ca",
          200: "#e9d3a5",
          300: "#ddb773",
          600: "#a56a22",
          700: "#8d571b"
        },
        sand: {
          50: "#fbf7f1",
          100: "#f6f0e4"
        }
      },
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        body: ["Manrope", "sans-serif"]
      },
      boxShadow: {
        soft: "0 24px 80px rgba(148, 120, 78, 0.15)"
      },
      backgroundImage: {
        "app-gradient": "radial-gradient(circle at top left, rgba(245, 222, 179, 0.52), transparent 30%), radial-gradient(circle at top right, rgba(208, 232, 198, 0.32), transparent 22%), linear-gradient(180deg, #fcfaf5 0%, #f8f4ea 100%)"
      }
    }
  },
  plugins: []
};
