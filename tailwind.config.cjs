module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        primary: '#3B82F6',
        accentFrom: '#6EE7B7',
        accentTo: '#3B82F6',
      },
      boxShadow: {
        glow: '0 6px 24px rgba(59,130,246,0.14)'
      }
    },
  },
  plugins: [],
}
