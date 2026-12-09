import { execFileSync } from "node:child_process";
import { build } from "esbuild";

await build({
  entryPoints: ["src/main.tsx"],
  bundle: true,
  minify: true,
  format: "iife",
  target: "es2022",
  define: {
    "import.meta.env.VITE_WASM_DEMO": '"false"',
    "process.env.NODE_ENV": '"production"',
  },
  outfile: "dist/app.js",
});
execFileSync(
  process.execPath,
  ["node_modules/tailwindcss/lib/cli.js", "-i", "src/theme.css", "-o", "dist/app.css", "--minify"],
  { stdio: "inherit" },
);
