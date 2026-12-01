/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/app/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#12233d",
        body: "#43536a",
        muted: "#5c6b81",
        line: "#dfe6ef",
        tint: "#f3f7fc",
        accent: "#1f5fbf",
        accentdark: "#174a96",
      },
    },
  },
  plugins: [],
};
