interface WasmApiExports {
  default: (moduleOrPath?: RequestInfo | URL) => Promise<unknown>;
  dispatch_api: (cmd: string, bodyJson: string) => string;
}

let wasmModulePromise: Promise<WasmApiExports> | null = null;

async function getWasmModule(): Promise<WasmApiExports | null> {
  if (import.meta.env?.VITE_WASM_DEMO !== "true") {
    return null;
  }
  if (!wasmModulePromise) {
    wasmModulePromise = import("../wasm/rocket_sizer_wasm.js")
      .then(async (loaded) => {
        const wasmMod = loaded as unknown as WasmApiExports;
        await wasmMod.default();
        return wasmMod;
      })
      .catch((err) => {
        wasmModulePromise = null;
        throw err;
      });
  }
  return wasmModulePromise;
}

export async function callWasmBackend<T>(
  cmd: string,
  args: Record<string, unknown>
): Promise<T | null> {
  const wasmMod = await getWasmModule();
  if (!wasmMod) {
    return null;
  }
  const rawJson = wasmMod.dispatch_api(cmd, JSON.stringify(args));
  return JSON.parse(rawJson) as T;
}
