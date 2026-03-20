import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        mochi: {
          magenta: "#ff00ff",
          cyan: "#00ffff",
          slate: "#1e293b",
          dark: "#0f172a",
          white: "#f8fafc",
          pink: "#FFD6FF",
          blue: "#B8C0FF",
          purple: "#E7C6FF",
          yellow: "#FFFFD1",
          green: "#CAFFBF",
          soft: "#F8F9FA",
          border: "#E9ECEF",
        },
      },
      backgroundImage: {
        'grid-pattern': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0V0zm1 1h38v38H1V1z' fill='%23B8C0FF' fill-opacity='0.1'/%3E%3C/svg%3E\")",
        'mochi-gradient': "linear-gradient(135deg, #FFD6FF 0%, #B8C0FF 100%)",
        'mochi-mesh': "radial-gradient(at 0% 0%, hsla(253,16%,7%,1) 0, transparent 50%), radial-gradient(at 50% 0%, hsla(225,39%,30%,1) 0, transparent 50%), radial-gradient(at 100% 0%, hsla(339,49%,30%,1) 0, transparent 50%)",
      }
    },
  },
  plugins: [],
};
export default config;
