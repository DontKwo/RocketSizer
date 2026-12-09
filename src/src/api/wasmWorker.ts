interface WasmApiExports {
  default: (moduleOrPath?: RequestInfo | URL) => Promise<unknown>;
  dispatch_api: (cmd: string, bodyJson: string) => string;
}

interface WorkerRequest {
  id: number;
  cmd: string;
  body: string;
}

let wasmPromise: Promise<WasmApiExports> | null = null;

function loadWasm(): Promise<WasmApiExports> {
  if (import.meta.env?.VITE_WASM_DEMO !== "true") {
    return Promise.reject(new Error("WASM demo disabled in this build"));
  }
  if (!wasmPromise) {
    wasmPromise = import("../wasm/rocket_sizer_wasm.js").then(async (loaded) => {
      const wasmMod = loaded as unknown as WasmApiExports;
      await wasmMod.default();
      return wasmMod;
    });
  }
  return wasmPromise;
}

self.onmessage = (event: MessageEvent<WorkerRequest>): void => {
  const { id, cmd, body } = event.data;
  loadWasm()
    .then((wasmMod) => self.postMessage({ id, ok: true, json: wasmMod.dispatch_api(cmd, body) }))
    .catch((err: unknown) => self.postMessage({ id, ok: false, error: String(err) }));
};
