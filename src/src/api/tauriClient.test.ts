import { describe, expect, it } from "vitest";
import { onBackendDegraded, validateHeritageModels } from "./tauriClient";

describe("tauriClient fallback notification", () => {
  it("notifies registered listener once when validateHeritageModels degrades in node env", async () => {
    const calls: string[] = [];
    const unsubscribe = onBackendDegraded((cmd) => calls.push(cmd));
    try {
      const res = await validateHeritageModels();
      expect(res).toBeNull();
      expect(calls).toEqual(["validate_heritage_models"]);
    } finally {
      unsubscribe();
    }
  });
});
