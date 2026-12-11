/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        velora: {
          bg: '#FAFAF8',
          surface: '#FFFFFF',
          muted: '#F3F2EF',
          stone: '#E8E6E1',
          border: '#E5E3DD',
          ink: '#171717',
          subink: '#52524E',
          subtle: '#787772',
          accent: '#7254D8',
          'accent-hover': '#5F41C4',
          'accent-soft': '#F1EDFC',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        body: ['"Inter"', '"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        subtle: '0 1px 2px rgba(23, 23, 23, 0.04), 0 4px 16px rgba(23, 23, 23, 0.04)',
        elevated: '0 8px 30px rgba(23, 23, 23, 0.07), 0 2px 6px rgba(23, 23, 23, 0.04)',
        card: '0 1px 3px rgba(23, 23, 23, 0.04)',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
      },
      letterSpacing: {
        tightest: '-0.03em',
        brand: '0.2em',
      },
    },
  },
  plugins: [],
};
