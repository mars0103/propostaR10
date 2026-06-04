import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#151515",
        yellow: "#E6E620",
        sand: "#F0E4C8",
        ocean: "#1AA0A0",
        white: "#FFFFFF",
      },
      fontFamily: {
        sans: ["'Poppins'", "'Poppins'", "system-ui", "sans-serif"],
        body: ["'Poppins'", "system-ui", "sans-serif"],
      },
      animation: {
        marquee: "marquee 18s linear infinite",
        "fade-up": "fadeUp 0.7s ease forwards",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
