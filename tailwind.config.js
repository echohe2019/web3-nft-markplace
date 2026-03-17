module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  mode: "jit",
  darkMode: "media", // Updated to media as recommended
  theme: {
    fontFamily: {
      display: ["JetBrains Mono", "monospace"],
      body: ["JetBrains Mono", "monospace"],
    },
    extend: {
      screens: {
        mf: "990px",
      },
      keyframes: {
        "slide-in": {
          "0%": {
            "-webkit-transform": "translateX(120%)",
            transform: "translateX(120%)",
          },
          "100%": {
            "-webkit-transform": "translateX(0%)",
            transform: "translateX(0%)",
          },
        },
      },
      animation: {
        "slide-in": "slide-in 0.5s ease-out",
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [
    require("@tailwindcss/forms"),
    {
      postcssPlugin: "tailwind-plugin-replace-color-adjust",
      Once(root) {
        root.walkDecls("color-adjust", (decl) => {
          decl.prop = "print-color-adjust";
        });
      },
    },
  ],
};
