// tailwind.config.cjs
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        "magic-deep": "#001F3D",
        "magic-olive": "#1B211A",
        "magic-accent": "#FF8C59", // accent; adjust if desired
        "glass-weak": "rgba(255,255,255,0.04)",
      },
      backgroundImage: {
        'magic-hero': 'linear-gradient(180deg, rgba(0,31,61,0.85), rgba(27,33,26,0.92))',
      },
    },
  },
  plugins: [],
};
