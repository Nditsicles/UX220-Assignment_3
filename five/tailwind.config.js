/** Portfolio theme.
 *  Colours are CSS variables (see src/input.css) so the same Tailwind classes
 *  switch between light and dark automatically from the browser's preference. */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  content: ["./index.html"],
  darkMode: "media", // follows prefers-color-scheme, no toggle needed
  theme: {
    extend: {
      colors: {
        canvas: token("canvas"),   // page background
        surface: token("surface"), // cards
        sunken: token("sunken"),   // inset panels / footer
        ink: token("ink"),         // body text
        muted: token("muted"),     // secondary text
        line: token("line"),       // borders
        accent: token("accent"),   // gold (dark) / bronze (light) — text & icons
        brand: token("brand"),     // filled buttons
        "on-brand": token("on-brand"),
      },
      fontFamily: {
        display: ['"Inknut Antiqua"', "Georgia", "serif"],
        serif: ['"Inria Serif"', "Georgia", "serif"],
        accent: ['"Italiana"', "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgb(var(--shadow) / 0.45)",
      },
    },
  },
  plugins: [],
};
