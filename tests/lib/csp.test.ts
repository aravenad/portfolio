import { describe, expect, it } from "vitest";

import { BASE_POLICY, inlineScripts, scriptHash, sitePolicy, withPolicy } from "../../src/lib/csp";

const page = (head: string) =>
  `<html><head><meta http-equiv="content-security-policy" content="${BASE_POLICY}">${head}</head></html>`;

describe("inlineScripts", () => {
  it("garde le code exécuté tel quel, et laisse les scripts à src et le JSON-LD", () => {
    const html = page(
      `<script>\n  let a = 1;\n</script><script type="module">import "x";</script>` +
        `<script type="module" src="/_astro/a.js"></script><script type="application/ld+json">{}</script>`,
    );
    expect(inlineScripts(html)).toEqual(["\n  let a = 1;\n", 'import "x";']);
  });
});

describe("sitePolicy", () => {
  it("autorise les scripts de toutes les pages par empreinte, jamais tout l'inline", () => {
    const policy = sitePolicy([page("<script>a()</script>"), page("<script>a()</script><script>b()</script>")]);
    const scripts = policy.split("; ").find((rule) => rule.startsWith("script-src"));

    expect(scripts).toBe(["script-src 'self'", ...[scriptHash("a()"), scriptHash("b()")].sort()].join(" "));
    expect(policy).toContain(BASE_POLICY);
  });
});

describe("withPolicy", () => {
  it("remplace la politique de la page, et laisse une page qui n'en a pas", () => {
    expect(withPolicy(page(""), "default-src 'self'")).toContain('content="default-src \'self\'"');
    expect(withPolicy("<html><head></head></html>", "default-src 'self'")).toBeNull();
  });
});
