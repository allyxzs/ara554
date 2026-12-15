// CLI do ARA 554 Farmácias.
import { readFileSync, writeFileSync } from "node:fs";
import { analisar, VERSAO, type Farmacia } from "./farmacia.ts";
import { farmaciaDemo } from "./demo.ts";
import { graficoSvg } from "./grafico.ts";
import { servir } from "./servidor.ts";

const [comando = "demo", argumento] = process.argv.slice(2);

try {
  switch (comando) {
    case "--version":
    case "-V":
      console.log(`ara554 ${VERSAO}`);
      break;
    case "demo":
      console.log(JSON.stringify(analisar(farmaciaDemo()), null, 2));
      break;
    case "analisar": {
      if (!argumento) throw new Error("uso: ara554 analisar <arquivo.json>");
      const dados = JSON.parse(readFileSync(argumento, "utf-8")) as Farmacia;
      console.log(JSON.stringify(analisar(dados), null, 2));
      break;
    }
    case "grafico": {
      const caminho = argumento ?? "assets/grafico.svg";
      writeFileSync(caminho, graficoSvg());
      console.log(`gráfico gravado em ${caminho}`);
      break;
    }
    case "serve":
      servir();
      break;
    default:
      throw new Error(
        `comando desconhecido '${comando}' (use demo, analisar, grafico, serve ou --version)`,
      );
  }
} catch (e) {
  console.error(`erro: ${e instanceof Error ? e.message : e}`);
  process.exit(1);
}
