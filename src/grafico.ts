// Gráfico SVG gerado pelo próprio código: colunas de estoque por gaveta,
// com a marca do estoque mínimo.
import { analisar, type Farmacia } from "./farmacia.ts";
import { farmaciaDemo } from "./demo.ts";

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function graficoSvg(dados: Farmacia = farmaciaDemo()): string {
  const resumo = analisar(dados);
  const itens = resumo.medicamentos;
  const largura = 820;
  const altura = 420;
  const base = 340;
  const maximo = Math.max(1, ...itens.map((i) => Math.max(i.estoque, i.minimo)));
  const passo = (largura - 60) / itens.length;
  const linhas: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}">`,
    `<rect width="100%" height="100%" fill="#f7f1e3"/>`,
    `<text x="24" y="36" font-family="Georgia,serif" font-size="20" fill="#3d4a3a">Estoque por gaveta (marca = mínimo)</text>`,
    `<line x1="30" y1="${base}" x2="${largura - 30}" y2="${base}" stroke="#8a6a45" stroke-width="4"/>`,
  ];
  itens.forEach((item, idx) => {
    const cx = 30 + passo * idx + passo / 2;
    const alturaBarra = (260 * item.estoque) / maximo;
    const alturaMinimo = (260 * item.minimo) / maximo;
    const cor = item.situacao_validade === "vencido" ? "#b3402e" : item.falta ? "#e8a13a" : "#4f7a5b";
    linhas.push(
      `<rect x="${(cx - 26).toFixed(1)}" y="${(base - alturaBarra).toFixed(1)}" width="52" height="${alturaBarra.toFixed(1)}" fill="${cor}"/>`,
      `<line x1="${(cx - 32).toFixed(1)}" y1="${(base - alturaMinimo).toFixed(1)}" x2="${(cx + 32).toFixed(1)}" y2="${(base - alturaMinimo).toFixed(1)}" stroke="#b3402e" stroke-width="3"/>`,
      `<text x="${cx.toFixed(1)}" y="${(base - alturaBarra - 8).toFixed(1)}" text-anchor="middle" font-family="Georgia,serif" font-size="15" fill="#3d4a3a">${item.estoque}</text>`,
      `<text x="${cx.toFixed(1)}" y="${base + 22}" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" fill="#3d4a3a">${esc(item.nome.split(" ").slice(0, 2).join(" "))}</text>`,
      `<text x="${cx.toFixed(1)}" y="${base + 40}" text-anchor="middle" font-family="Georgia,serif" font-size="12" fill="#7a6a4d">lote ${esc(item.lote)}</text>`,
    );
  });
  linhas.push("</svg>");
  return linhas.join("\n") + "\n";
}
