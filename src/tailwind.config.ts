import type { Config } from "tailwindcss";
import { PALETTE, TAILWIND_SAFELIST } from "./src/theme";

const config: Config = {
  content: [],
  safelist: TAILWIND_SAFELIST,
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
