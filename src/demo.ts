// Dados fictícios fixos da demonstração (determinísticos, offline).
import type { Farmacia } from "./farmacia.ts";

export function farmaciaDemo(): Farmacia {
  return {
    farmacia: "Farmácia Central (fictícia)",
    hoje: "2026-12-15",
    medicamentos: [
      { nome: "Dipirona 500 mg", estoque: 84, minimo: 40, validade: "2027-02-01", lote: "D-231" },
      { nome: "Paracetamol 750 mg", estoque: 22, minimo: 40, validade: "2026-12-28", lote: "P-118" },
      { nome: "Omeprazol 20 mg", estoque: 56, minimo: 30, validade: "2026-12-20", lote: "O-077" },
      { nome: "Losartana 50 mg", estoque: 12, minimo: 30, validade: "2027-05-01", lote: "L-540" },
      { nome: "Vitamina D 1000 UI", estoque: 45, minimo: 20, validade: "2026-11-30", lote: "V-309" },
      { nome: "Soro fisiológico 500 ml", estoque: 18, minimo: 24, validade: "2027-01-10", lote: "S-612" },
      { nome: "Álcool 70% 1 L", estoque: 64, minimo: 36, validade: "2027-08-01", lote: "A-045" },
      { nome: "Termômetro digital", estoque: 9, minimo: 6, validade: "2028-01-01", lote: "T-900" },
    ],
    receitas: [
      { id: "R-301", paciente: "Ana", status: "a_separar", itens: 3 },
      { id: "R-302", paciente: "Carlos", status: "separando", itens: 2 },
      { id: "R-303", paciente: "Beatriz", status: "pronta", itens: 1 },
      { id: "R-304", paciente: "Roberto", status: "a_separar", itens: 4 },
      { id: "R-305", paciente: "Lúcia", status: "entregue", itens: 2 },
    ],
    entregas: [
      { id: "E-71", bairro: "Centro", status: "pendente", prioridade: "alta" },
      { id: "E-72", bairro: "Vila Nova", status: "pendente", prioridade: "normal" },
      { id: "E-73", bairro: "Centro", status: "a_caminho", prioridade: "alta" },
      { id: "E-74", bairro: "Jardim", status: "entregue", prioridade: "normal" },
      { id: "E-75", bairro: "Vila Nova", status: "pendente", prioridade: "alta" },
    ],
  };
}
