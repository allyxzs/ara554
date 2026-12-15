// Servidor local do ARA 554 — só 127.0.0.1, só stdlib do Node.
import { createServer, type Server } from "node:http";
import { analisar, VERSAO, type Farmacia } from "./farmacia.ts";
import { farmaciaDemo } from "./demo.ts";
import { PAGINA_HTML } from "./pagina.ts";

export const PORTA = 5540;

function json(res: import("node:http").ServerResponse, status: number, valor: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(valor));
}

async function lerCorpo(req: import("node:http").IncomingMessage): Promise<unknown> {
  const partes: Buffer[] = [];
  let total = 0;
  for await (const parte of req) {
    total += (parte as Buffer).length;
    if (total > 1_000_000) throw new Error("corpo grande demais");
    partes.push(parte as Buffer);
  }
  const texto = Buffer.concat(partes).toString("utf-8");
  return texto.trim() === "" ? {} : JSON.parse(texto);
}

export function criarServidor(): Server {
  return createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", "http://127.0.0.1");
      if (req.method === "GET" && url.pathname === "/") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(PAGINA_HTML);
      } else if (req.method === "GET" && url.pathname === "/api/health") {
        json(res, 200, { ok: true, agente: "ara554", porta: PORTA, versao: VERSAO });
      } else if (req.method === "GET" && url.pathname === "/api/demo") {
        const dados = farmaciaDemo();
        json(res, 200, { dados, resumo: analisar(dados) });
      } else if (req.method === "POST" && url.pathname === "/api/analisar") {
        const corpo = (await lerCorpo(req)) as Partial<Farmacia>;
        const dados = corpo && corpo.medicamentos ? (corpo as Farmacia) : farmaciaDemo();
        json(res, 200, analisar(dados));
      } else {
        json(res, 404, { erro: "rota não encontrada" });
      }
    } catch (e) {
      json(res, 400, { erro: e instanceof Error ? e.message : "erro inesperado" });
    }
  });
}

export function servir(): void {
  criarServidor().listen(PORTA, "127.0.0.1", () => {
    console.log(`ARA 554 Farmácias em http://127.0.0.1:${PORTA} (só localhost; Ctrl+C para parar)`);
  });
}
