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
        // Kashmir-inspired color palette
        kashmir: {
          // Mountain peaks (snow-capped)
          snow: {
            50: '#fafbff',
            100: '#f0f4ff',
            200: '#e1e9ff',
          },
          // Sky and Dal Lake
          sky: {
            50: '#e6f3ff',
            100: '#cce7ff',
            200: '#99cfff',
            300: '#66b7ff',
            400: '#339fff',
            500: '#0087ff',
            600: '#006acc',
            700: '#004d99',
            800: '#003366',
            900: '#001a33',
          },
          // Valleys and meadows
          meadow: {
            50: '#f0fdf4',
            100: '#dcfce7',
            200: '#bbf7d0',
            300: '#86efac',
            400: '#4ade80',
            500: '#22c55e',
            600: '#16a34a',
            700: '#15803d',
            800: '#166534',
            900: '#14532d',
          },
          // Chinar leaves (autumn)
          chinar: {
            50: '#fff7ed',
            100: '#ffedd5',
            200: '#fed7aa',
            300: '#fdba74',
            400: '#fb923c',
            500: '#f97316',
            600: '#ea580c',
            700: '#c2410c',
            800: '#9a3412',
            900: '#7c2d12',
          },
          // Saffron fields
          saffron: {
            50: '#fefce8',
            100: '#fef9c3',
            200: '#fef08a',
            300: '#fde047',
            400: '#facc15',
            500: '#eab308',
            600: '#ca8a04',
            700: '#a16207',
            800: '#854d0e',
            900: '#713f12',
          },
          // Mountains (dark)
          mountain: {
            50: '#f8fafc',
            100: '#f1f5f9',
            200: '#e2e8f0',
            300: '#cbd5e1',
            400: '#94a3b8',
            500: '#64748b',
            600: '#475569',
            700: '#334155',
            800: '#1e293b',
            900: '#0f172a',
          }
        }
      }
    },
  },
  plugins: [],
}

