import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
    },
    extend: {
      colors: {
        espresso: {
          DEFAULT: "#2B1B12",
          light: "#3D2818",
          dark: "#1A100A",
        },
        chocolate: "#17100B",
        cream: {
          DEFAULT: "#FAF6EF",
          dim: "#F3ECDF",
        },
        beige: {
          DEFAULT: "#E8DCC5",
          light: "#F1E8D8",
        },
        gold: {
          DEFAULT: "#C9A15A",
          soft: "#D8B876",
          muted: "#A98A52",
        },
        caramel: "#A9673A",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      fontSize: {
        "hero-mobile": ["3rem", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        hero: ["6.5rem", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
      },
      borderRadius: {
        xl2: "1.75rem",
        "4xl": "2.5rem",
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(23,16,11,0.35)",
        lift: "0 30px 80px -25px rgba(23,16,11,0.5)",
        glow: "0 0 0 1px rgba(201,161,90,0.25), 0 20px 60px -20px rgba(201,161,90,0.35)",
      },
      backgroundImage: {
        "grain": "url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJuIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMC44IiBudW1PY3RhdmVzPSI0IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI24pIiBvcGFjaXR5PSIwLjA0Ii8+PC9zdmc+')",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        steam: {
          "0%": { transform: "translateY(0) scaleX(1)", opacity: "0" },
          "20%": { opacity: "0.5" },
          "100%": { transform: "translateY(-60px) scaleX(1.4)", opacity: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        steam: "steam 4s ease-in-out infinite",
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
