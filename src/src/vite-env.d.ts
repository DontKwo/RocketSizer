/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WASM_DEMO?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module "*rocket_sizer_wasm.js" {
  export default function initWasm(moduleOrPath?: RequestInfo | URL): Promise<unknown>;
  export function dispatch_api(cmd: string, bodyJson: string): string;
}
