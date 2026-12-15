// UI-objeto do ARA 554: gaveteiro de farmácia antiga, com puxadores de
// latão, plaquinhas de lote e frascos rotulados na prateleira de cima.

export const PAGINA_HTML = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 554 — Farmácias · gaveteiro</title>
<style>
*{box-sizing:border-box}
body{margin:0;font-family:Georgia,'Times New Roman',serif;color:#3d4a3a;
background:repeating-linear-gradient(0deg,#e9e2cf 0 52px,#e0d5b8 52px 54px);
min-height:100vh;padding:26px 14px 44px}
h1{text-align:center;margin:0;font-size:30px;letter-spacing:2px}
.sub{text-align:center;margin:6px 0 18px;font-style:italic;color:#6d7a63}
.movel{max-width:1020px;margin:0 auto;background:linear-gradient(#7c5a38,#6d4e2f);
border:8px solid #54391f;border-radius:10px;padding:18px 20px 20px;
box-shadow:0 18px 42px rgba(61,42,20,.45)}
.frascos{display:flex;gap:16px;justify-content:center;align-items:flex-end;
border-bottom:10px solid #54391f;padding-bottom:10px;margin-bottom:16px}
.frasco{width:44px;border:2.5px solid #40513f;border-radius:7px 7px 5px 5px;
position:relative;background:linear-gradient(rgba(255,255,255,.55),rgba(255,255,255,.1))}
.frasco:before{content:"";position:absolute;top:-13px;left:12px;width:16px;height:11px;
background:#8a6a45;border:2px solid #54391f;border-radius:3px 3px 0 0}
.frasco span{position:absolute;left:4px;right:4px;top:34%;background:#f7f1e3;
border:1px solid #b9a888;font-size:10px;text-align:center;padding:2px 0;letter-spacing:1px}
.gavetas{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:13px}
.gaveta{background:linear-gradient(#8a653f,#7c5a38);border:3px solid #54391f;border-radius:5px;
padding:12px 12px 14px;text-align:center;color:#f7f1e3;box-shadow:inset 0 0 0 2px rgba(247,241,227,.14)}
.plaquinha{display:inline-block;background:#f7f1e3;color:#3d4a3a;border:2px solid #b08d4f;
border-radius:3px;padding:3px 14px;font-weight:bold;font-size:15px;min-height:30px}
.gaveta small{display:block;margin-top:7px;color:#e6dcc0;font-size:13px;line-height:1.5}
.puxador{width:56px;height:16px;margin:9px auto 0;border:4px solid #c9a227;
border-top:none;border-radius:0 0 30px 30px}
.gaveta.vencido{outline:3px solid #b3402e}
.gaveta.falta{outline:3px solid #e8a13a}
.selo{display:inline-block;background:#b3402e;color:#fff;font-size:11px;font-weight:bold;
padding:2px 9px;border-radius:9px;margin-top:6px}
.selo.breve{background:#e8a13a;color:#3d2a08}
.colunas{max-width:1020px;margin:20px auto 0;display:grid;grid-template-columns:1fr 1fr;gap:20px}
@media(max-width:820px){.colunas{grid-template-columns:1fr}}
.cartao{background:#f7f1e3;border:3px solid #8a6a45;border-radius:8px;padding:16px 20px;
box-shadow:0 12px 28px rgba(61,42,20,.3)}
.cartao h2{margin:0 0 8px;font-size:18px;letter-spacing:2px}
.linha{display:flex;justify-content:space-between;gap:12px;padding:6px 2px;
border-bottom:1px dashed #cbbd97;font-size:15px}
.prioridade{color:#b3402e;font-weight:bold}
.ressalva{max-width:1020px;margin:18px auto 0;background:#fdf6e0;border:2px dashed #b08d4f;
border-radius:8px;padding:12px 18px;font-size:14.5px}
.ferramentas{max-width:1020px;margin:0 auto}
textarea{width:100%;height:150px;margin-top:16px;background:#fffdf4;color:#3d4a3a;
border:1.5px dashed #b9a888;border-radius:4px;padding:10px;font:13px/1.5 monospace}
button{font:inherit;font-size:15px;margin-top:10px;padding:8px 20px;cursor:pointer;
background:#4f7a5b;color:#f7f1e3;border:2px solid #37563f;border-radius:20px;font-weight:bold}
.erro{color:#b3402e}
</style></head><body>
<h1>ARA 554 · FARMÁCIAS</h1>
<p class="sub">o gaveteiro antigo: estoque por lote, receitas a separar e entregas — só nesta máquina</p>
<div class="movel">
  <div class="frascos" id="frascos"></div>
  <div class="gavetas" id="gavetas">abrindo as gavetas…</div>
</div>
<div class="colunas">
  <section class="cartao"><h2>RECEITAS A SEPARAR</h2><div id="receitas"></div></section>
  <section class="cartao"><h2>ENTREGAS</h2><div id="entregas"></div></section>
</div>
<div class="ressalva" id="ressalva"></div>
<div class="ferramentas">
  <div id="alertas" style="margin-top:14px"></div>
  <textarea id="entrada" aria-label="JSON da farmácia"></textarea>
  <button id="analisar">Reorganizar o gaveteiro</button>
  <p id="erro" class="erro"></p>
</div>
<script>
const CORES = ["#7fa88a","#b7c9a8","#d9c58a","#a8b8c9","#c9a8a8","#8ab0a0","#c2b280","#9db38a"];
function desenhar(r) {
  document.getElementById("frascos").innerHTML = r.medicamentos.slice(0, 6).map((m, i) =>
    '<div class="frasco" style="height:' + (74 + (i % 3) * 16) + 'px;background-color:' + CORES[i] + '">' +
    '<span>' + m.lote + '</span></div>').join("");
  document.getElementById("gavetas").innerHTML = r.medicamentos.map(m => {
    const classe = m.situacao_validade === "vencido" ? "vencido" : m.falta ? "falta" : "";
    const selo = m.situacao_validade === "vencido" ? '<span class="selo">VENCIDO</span>'
      : m.situacao_validade === "vence_em_breve" ? '<span class="selo breve">vence em ' + m.dias_validade + 'd</span>'
      : m.falta ? '<span class="selo breve">repor ' + m.reposicao_sugerida + '</span>' : "";
    return '<div class="gaveta ' + classe + '"><span class="plaquinha">' + m.nome + '</span>' +
      '<small>estoque ' + m.estoque + ' un (mín. ' + m.minimo + ') · lote ' + m.lote + '<br>validade ' + m.validade + '</small>' +
      selo + '<div class="puxador"></div></div>';
  }).join("");
  document.getElementById("receitas").innerHTML =
    (r.receitas.a_separar.map(x =>
      '<div class="linha"><span>' + x.id + ' · ' + x.paciente + '</span><span>' + x.itens + ' itens</span></div>').join("") ||
      '<div class="linha"><span>nenhuma esperando</span></div>') +
    '<div class="linha"><b>itens a separar</b><b>' + r.receitas.itens_a_separar + '</b></div>' +
    '<div class="linha"><span>por status</span><span>' +
      Object.entries(r.receitas.por_status).map(([s, n]) => s + ": " + n).join(" · ") + '</span></div>';
  document.getElementById("entregas").innerHTML =
    r.entregas.pendentes.map(e =>
      '<div class="linha"><span>' + e.id + ' · ' + e.bairro + '</span>' +
      '<span class="' + (e.prioridade === "alta" ? "prioridade" : "") + '">' + e.status +
      (e.prioridade === "alta" ? " · ALTA" : "") + '</span></div>').join("") +
    '<div class="linha"><b>alta prioridade</b><b>' + r.entregas.pendentes_alta_prioridade + '</b></div>';
  document.getElementById("ressalva").textContent = "⚕ " + r.ressalva;
  document.getElementById("alertas").innerHTML = r.alertas.map(a =>
    '<div class="linha" style="color:#b3402e"><span>⚠ ' + a + '</span></div>').join("");
}
fetch("/api/demo").then(r => r.json()).then(d => {
  document.getElementById("entrada").value = JSON.stringify(d.dados, null, 2);
  desenhar(d.resumo);
});
document.getElementById("analisar").onclick = async () => {
  const erro = document.getElementById("erro");
  try {
    const dados = JSON.parse(document.getElementById("entrada").value);
    const r = await fetch("/api/analisar", {method: "POST",
      headers: {"Content-Type": "application/json"}, body: JSON.stringify(dados)});
    const corpo = await r.json();
    if (!r.ok) throw new Error(corpo.erro || "erro");
    erro.textContent = "";
    desenhar(corpo);
  } catch (e) { erro.textContent = "Não deu para reorganizar: " + e.message; }
};
</script></body></html>
`;
