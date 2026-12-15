import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar } from "../src/farmacia.ts";
import { farmaciaDemo } from "../src/demo.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo determinística", () => {
  assert.deepEqual(analisar(farmaciaDemo()), analisar(farmaciaDemo()));
  assert.equal(farmaciaDemo().hoje, "2026-12-15");
});

test("gráfico determinístico", () => {
  const svg = graficoSvg();
  assert.equal(svg, graficoSvg());
  assert.match(svg, /Dipirona/);
  assert.ok(svg.startsWith("<svg"));
});
