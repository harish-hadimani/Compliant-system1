export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#08112a',
        panel: '#111827',
        card: '#15203d',
        accent: '#6366f1',
        accentSoft: '#7c3aed',
      },
      boxShadow: {
        soft: '0 24px 80px rgba(15, 23, 42, 0.18)',
      },
    },
  },
  plugins: [],
};
