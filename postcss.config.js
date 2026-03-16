module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {
      overrideBrowserslist: [
        "last 1 chrome version",
        "last 1 firefox version",
        "last 1 safari version",
      ],
      warnings: function (warn) {
        if (
          warn.message.includes("Replace color-adjust to print-color-adjust")
        ) {
          return false;
        }
        return true;
      },
    },
  },
};
