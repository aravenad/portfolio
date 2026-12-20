import { describe, expect, it } from "vitest";

import { enhance } from "../../src/lib/enhance";

describe("enhance", () => {
  it("lance le comportement aussitôt, avec un signal valide", () => {
    const signals: AbortSignal[] = [];
    enhance((signal) => signals.push(signal));

    expect(signals).toHaveLength(1);
    expect(signals[0].aborted).toBe(false);
  });
});
