import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";
import { farmaciaDemo } from "../src/demo.ts";

let servidor: Server;
let base: string;

before(async () => {
  servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address() as { port: number };
  base = `http://127.0.0.1:${endereco.port}`;
});

after(() => servidor.close());

test("health", async () => {
  const r = await fetch(`${base}/api/health`);
  const corpo = (await r.json()) as Record<string, unknown>;
  assert.equal(corpo.ok, true);
  assert.equal(corpo.agente, "ara554");
  assert.equal(corpo.porta, 5540);
});

test("demo e página", async () => {
  const r = await fetch(`${base}/api/demo`);
  const corpo = (await r.json()) as { resumo: { vencidos: string[] } };
  assert.deepEqual(corpo.resumo.vencidos, ["Vitamina D 1000 UI"]);
  const pagina = await (await fetch(`${base}/`)).text();
  assert.match(pagina, /RECEITAS A SEPARAR/);
  assert.match(pagina, /gaveta/);
});

test("POST analisar", async () => {
  const r = await fetch(`${base}/api/analisar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(farmaciaDemo()),
  });
  const corpo = (await r.json()) as { faltas: string[]; ressalva: string };
  assert.equal(corpo.faltas.length, 3);
  assert.match(corpo.ressalva, /farmacêutico/);
});
