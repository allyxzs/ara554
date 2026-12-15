import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");

test("CLI --version e demo", () => {
  const versao = execFileSync("node", [join(raiz, "src/main.ts"), "--version"], {
    encoding: "utf-8",
  });
  assert.match(versao, /^ara554 1\.0\.0/);
  const demo = execFileSync("node", [join(raiz, "src/main.ts"), "demo"], {
    encoding: "utf-8",
  });
  const resumo = JSON.parse(demo) as { unidades_em_estoque: number };
  assert.equal(resumo.unidades_em_estoque, 310);
});
