<p align="center"><img src="assets/demo.gif" alt="ARA 554 Farmácias em ação" width="760"></p>

<p align="center"><img src="assets/logo.svg" alt="Logo ARA 554" width="110"></p>

# ARA 554 · Farmácias

**O gaveteiro da farmácia: estoque por lote, validade, receitas a separar e entregas.**

Um assistente completo e privado para farmácias. A interface é um **gaveteiro de farmácia antiga**: cada medicamento mora numa **gaveta de madeira com plaquinha de lote e puxador de latão**, com **frascos rotulados** na prateleira de cima. Gaveta com contorno vermelho é vencido; âmbar, falta ou validade chegando.

Família ARA 5xx (Agentes de Domínio) · roda 100% na sua máquina, em
`127.0.0.1:5540`, sem mandar nada para a nuvem, sem conta e sem telemetria.

## O que faz

- **Estoque de medicamentos por lote** — unidades, mínimo, validade em dias, vencidos e "vence em breve" (até 30 dias) em alerta.
- **Alertas de falta** — estoque abaixo do mínimo com reposição sugerida (dobro do mínimo menos o atual).
- **Receitas a separar (registro)** — fila por status, quem espera e quantos itens faltam separar.
- **Entregas** — pendentes ordenadas por prioridade (alta primeiro) e agrupadas por bairro.
- **CLI + API JSON** — `demo`, `analisar arquivo.json`, `grafico`, `serve`, `--version`; `GET /api/health`, `GET /api/demo`, `POST /api/analisar`. TypeScript no Node 22+, zero dependências.

> ⚕ **Ressalva honesta:** organização de estoque, receitas (registro) e entregas. Não orienta uso, dose ou troca de medicamento — isso é com o farmacêutico e o médico.

## Exemplo conferido (demo determinística)

Saída real de `./bin/ara554 demo` com os dados fictícios fixos de
15/12/2026 (resumida):

```text
unidades em estoque .... 310
vencido .................. Vitamina D 1000 UI (lote V-309, há 15 dias)
vencem em breve .......... Omeprazol 20 mg (5d) · Paracetamol 750 mg (13d) · Soro (26d)
faltas ................... Paracetamol (repor 58) · Losartana (repor 48) · Soro (repor 30)
receitas a separar ....... R-301 Ana · R-304 Roberto (7 itens)
entregas ................. 4 pendentes, 3 de alta prioridade (Centro e Vila Nova)
```

## A interface

<p align="center"><img src="assets/print.png" alt="Print da interface do ARA 554" width="760"></p>

## Gráfico gerado pelo próprio código

<p align="center"><img src="assets/grafico.svg" alt="Gráfico do ARA 554" width="700"></p>

## Como rodar

```bash
./bin/ara554 demo                          # demonstração offline
./bin/ara554 analisar exemplo/farmacia.json
./bin/ara554 serve                         # gaveteiro em 127.0.0.1:5540
```

Depois abra <http://127.0.0.1:5540> no navegador.

## API JSON (só localhost)

- `GET /api/health` → `{"ok":true,"agente":"ara554","porta":5540,...}`
- `GET /api/demo` → dados fictícios + resumo analisado
- `POST /api/analisar` → corpo JSON com `hoje`, `medicamentos`, `receitas`, `entregas`

## Testes

```bash
make check        # 10 testes (node --test) + demo + gráfico byte a byte
```

`make check` roda os testes, a demo, o comando principal no arquivo de
exemplo e confere o `assets/grafico.svg` byte a byte contra o comando
`grafico`.

## Privacidade

Tudo local: o servidor escuta só em `127.0.0.1`, não há chamadas de rede,
CDN, fontes externas nem telemetria. Seus dados ficam no arquivo JSON que
você apontar.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
