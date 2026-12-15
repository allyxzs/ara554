import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, RESSALVA } from "../src/farmacia.ts";
import { farmaciaDemo } from "../src/demo.ts";

test("estoque, validade e faltas", () => {
  const r = analisar(farmaciaDemo());
  assert.deepEqual(r.vencidos, ["Vitamina D 1000 UI"]);
  assert.deepEqual(r.vencem_em_breve, [
    "Paracetamol 750 mg",
    "Omeprazol 20 mg",
    "Soro fisiológico 500 ml",
  ]);
  assert.deepEqual(r.faltas, [
    "Paracetamol 750 mg",
    "Losartana 50 mg",
    "Soro fisiológico 500 ml",
  ]);
  assert.equal(r.unidades_em_estoque, 310);
  const losartana = r.medicamentos.find((m) => m.nome.startsWith("Losartana"))!;
  assert.equal(losartana.reposicao_sugerida, 48);
  const omeprazol = r.medicamentos.find((m) => m.nome.startsWith("Omeprazol"))!;
  assert.equal(omeprazol.dias_validade, 5);
});

test("receitas a separar e entregas por prioridade", () => {
  const r = analisar(farmaciaDemo());
  assert.equal(r.receitas.a_separar.length, 2);
  assert.equal(r.receitas.itens_a_separar, 7);
  assert.equal(r.receitas.por_status["a_separar"], 2);
  assert.deepEqual(
    r.entregas.pendentes.map((e) => e.id),
    ["E-71", "E-73", "E-75", "E-72"],
  );
  assert.equal(r.entregas.pendentes_alta_prioridade, 3);
  assert.equal(r.entregas.por_bairro["Centro"], 2);
});

test("ressalva honesta e alertas", () => {
  const r = analisar(farmaciaDemo());
  assert.equal(r.ressalva, RESSALVA);
  assert.match(r.ressalva, /Não orienta uso/);
  assert.ok(r.alertas.some((a) => a.includes("VENCIDO")));
  assert.ok(r.alertas.some((a) => a.includes("Losartana")));
});

test("dados inválidos dão erro", () => {
  const dados = farmaciaDemo();
  dados.medicamentos = [];
  assert.throws(() => analisar(dados), /medicamentos/);
  const dados2 = farmaciaDemo();
  dados2.medicamentos[0].validade = "15/12/2026";
  assert.throws(() => analisar(dados2), /data inválida/);
});
