/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./feature/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#1F108E",
        primaryContainer: "#3730A3",
        secondary: "#712AE2",
        secondaryContainer: "#EDE7FF",
        surface: "#F8F9FF",
        surfaceContainer: "#E5EEFF",
        surfaceContainerLow: "#EFF4FF",
        inverseSurface: "#213145",
        outline: "#777584",
        outlineVariant: "#C8C4D5",
        success: "#006C4A",
        successContainer: "#D1FAE5",
        error: "#BF0715",
        errorContainer: "#FFDAD6",
        warning : "#904D00",
        warningContainer : "#FEF3C7"
      },
    },
  },
  plugins: [],
};
