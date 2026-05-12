import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#F7F7F5",
        surface: "#FFFFFF",
        "text-main": "#111111",
        muted: "#666A70",
        border: "#E4E4E0",
        primary: "#0071E3",
        "primary-hover": "#005BB8",
        data: "#1D7F5F",
        risk: "#B54708",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Noto Sans KR",
          "Apple SD Gothic Neo",
          "sans-serif",
        ],
      },
      maxWidth: {
        content: "1120px",
        hero: "1200px",
        prose: "680px",
      },
    },
  },
  plugins: [],
};

export default config;
