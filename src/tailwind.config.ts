import type { Config } from "tailwindcss";
import { PALETTE } from "./src/theme";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blueprint: {
          950: PALETTE.blueprint950,
          900: PALETTE.blueprint900,
          800: PALETTE.blueprint800,
          700: PALETTE.blueprint700,
        },
      },
    },
  },
  plugins: [],
};

export default config;
