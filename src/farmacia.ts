// Núcleo do ARA 554 Farmácias: estoque de medicamentos, receitas a
// separar (registro) e entregas. Organização de estoque/agenda — não
// orienta uso de medicamento.

export const VERSAO = "1.0.0";
export const VALIDADE_ALERTA_DIAS = 30;
export const RESSALVA =
  "Organização de estoque, receitas (registro) e entregas. " +
  "Não orienta uso, dose ou troca de medicamento — isso é com o " +
  "farmacêutico e o médico.";

export interface Medicamento {
  nome: string;
  estoque: number;
  minimo: number;
  validade: string;
  lote: string;
}

export interface Receita {
  id: string;
  paciente: string;
  status: string; // a_separar | separando | pronta | entregue
  itens: number;
}

export interface Entrega {
  id: string;
  bairro: string;
  status: string; // pendente | a_caminho | entregue
  prioridade: string; // alta | normal
}

export interface Farmacia {
  farmacia: string;
  hoje: string;
  medicamentos: Medicamento[];
  receitas: Receita[];
  entregas: Entrega[];
}

function r2(x: number): number {
  return Math.round(x * 100) / 100;
}

function diasEntre(de: string, ate: string): number {
  const a = Date.parse(de + "T00:00:00Z");
  const b = Date.parse(ate + "T00:00:00Z");
  if (Number.isNaN(a) || Number.isNaN(b)) {
    throw new Error(`data inválida (esperado AAAA-MM-DD): ${de} / ${ate}`);
  }
  return Math.round((b - a) / 86_400_000);
}

export function analisar(dados: Farmacia) {
  if (!dados || !Array.isArray(dados.medicamentos) || dados.medicamentos.length === 0) {
    throw new Error("lista 'medicamentos' vazia ou ausente");
  }
  if (!Array.isArray(dados.receitas) || !Array.isArray(dados.entregas)) {
    throw new Error("campos 'receitas' e 'entregas' precisam ser listas");
  }
  const alertas: string[] = [];
  const medicamentos = dados.medicamentos.map((m) => {
    if (!m.nome || m.estoque < 0 || m.minimo < 0) {
      throw new Error(`medicamento inválido: ${JSON.stringify(m)}`);
    }
    const dias = diasEntre(dados.hoje, m.validade);
    const situacao = dias < 0 ? "vencido" : dias <= VALIDADE_ALERTA_DIAS ? "vence_em_breve" : "ok";
    const falta = m.estoque < m.minimo;
    if (situacao === "vencido") {
      alertas.push(`VENCIDO há ${-dias} dia(s): ${m.nome} (lote ${m.lote}, ${m.estoque} un) — retirar da prateleira`);
    } else if (situacao === "vence_em_breve") {
      alertas.push(`vence em ${dias} dia(s): ${m.nome} (lote ${m.lote}, ${m.estoque} un)`);
    }
    if (falta) {
      alertas.push(`estoque abaixo do mínimo: ${m.nome} (${m.estoque} de ${m.minimo} un)`);
    }
    return {
      nome: m.nome,
      estoque: m.estoque,
      minimo: m.minimo,
      validade: m.validade,
      lote: m.lote,
      dias_validade: dias,
      situacao_validade: situacao,
      falta,
      reposicao_sugerida: falta ? 2 * m.minimo - m.estoque : 0,
    };
  });

  const receitasPorStatus: Record<string, number> = {};
  for (const r of dados.receitas) {
    receitasPorStatus[r.status] = (receitasPorStatus[r.status] ?? 0) + 1;
  }
  const aSeparar = dados.receitas
    .filter((r) => r.status === "a_separar")
    .map((r) => ({ id: r.id, paciente: r.paciente, itens: r.itens }));

  const peso = (p: string) => (p === "alta" ? 0 : 1);
  const entregasPendentes = dados.entregas
    .filter((e) => e.status !== "entregue")
    .sort((a, b) => peso(a.prioridade) - peso(b.prioridade) || a.id.localeCompare(b.id))
    .map((e) => ({ id: e.id, bairro: e.bairro, status: e.status, prioridade: e.prioridade }));
  const entregasPorBairro: Record<string, number> = {};
  for (const e of entregasPendentes) {
    entregasPorBairro[e.bairro] = (entregasPorBairro[e.bairro] ?? 0) + 1;
  }

  return {
    farmacia: dados.farmacia,
    hoje: dados.hoje,
    medicamentos,
    vencidos: medicamentos.filter((m) => m.situacao_validade === "vencido").map((m) => m.nome),
    vencem_em_breve: medicamentos.filter((m) => m.situacao_validade === "vence_em_breve").map((m) => m.nome),
    faltas: medicamentos.filter((m) => m.falta).map((m) => m.nome),
    unidades_em_estoque: medicamentos.reduce((s, m) => s + m.estoque, 0),
    receitas: {
      total: dados.receitas.length,
      por_status: receitasPorStatus,
      a_separar: aSeparar,
      itens_a_separar: aSeparar.reduce((s, r) => s + r.itens, 0),
    },
    entregas: {
      pendentes: entregasPendentes,
      pendentes_alta_prioridade: entregasPendentes.filter((e) => e.prioridade === "alta").length,
      por_bairro: entregasPorBairro,
    },
    alertas,
    ressalva: RESSALVA,
  };
}

export type Resumo = ReturnType<typeof analisar>;
export { r2 };
