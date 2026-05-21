import React, { useState } from "react";
import {
  DollarSign, TrendingUp, TrendingDown, Wallet,
  Search, SlidersHorizontal, MoreVertical, ChevronRight, ChevronDown,
} from "lucide-react";

const kpis = [
  [DollarSign,   "blue-bg",   "CAPEX Total Aprovado",  "R$ 245,8 mi", "Orçamento vigente"],
  [TrendingUp,   "green-bg",  "Realizado Acumulado",   "R$ 134,1 mi", "54,6% do CAPEX total"],
  [Wallet,       "purple-bg", "Comprometido 2026",     "R$ 87,2 mi",  "35,5% do CAPEX total"],
  [TrendingDown, "yellow-bg", "Saldo Disponível",      "R$ 24,5 mi",  "9,9% restante"],
];

const rows = [
  { num: "PRJ-001", pep: "1.234.567", cc: "CC-ITAIM-01", unidade: "Hospital Itaim", nome: "Ampliação Ultrassom", capex: "Equipamento", plan: "98,0", ob: "45,2", mb: "22,8", cpob: "8,4", ti: "3,2", me: "1,8", realAcum: "75,2", real26: "28,4", comp26: "35,6", capex26: "64,0", saldo: "34,0", pct: "46,2%", status: "ok" },
  { num: "PRJ-002", pep: "2.345.678", cc: "CC-PAUL-01", unidade: "Unidade Paulista", nome: "Reforma CTI Adulto", capex: "Obra Civil", plan: "62,0", ob: "28,3", mb: "14,1", cpob: "5,2", ti: "2,0", me: "0,8", realAcum: "44,8", real26: "18,2", comp26: "26,8", capex26: "45,0", saldo: "17,2", pct: "52,1%", status: "warn" },
  { num: "PRJ-003", pep: "3.456.789", cc: "CC-DIAG-01", unidade: "Centro Diagnósticos", nome: "Nova Subestação", capex: "Infraestrutura", plan: "45,0", ob: "20,8", mb: "10,4", cpob: "3,8", ti: "1,5", me: "0,6", realAcum: "27,8", real26: "15,4", comp26: "17,6", capex26: "45,0", saldo: "12,9", pct: "61,8%", status: "late" },
  { num: "PRJ-004", pep: "4.567.890", cc: "CC-ITAIM-02", unidade: "Hospital Itaim", nome: "Atualização Elétrica", capex: "Equipamento", plan: "28,5", ob: "13,2", mb: "6,6", cpob: "2,4", ti: "0,9", me: "0,4", realAcum: "18,4", real26: "7,4", comp26: "11,0", capex26: "18,4", saldo: "10,1", pct: "38,7%", status: "ok" },
  { num: "PRJ-005", pep: "5.678.901", cc: "CC-ITAIM-03", unidade: "Hospital Itaim", nome: "Reforma Oncologia", capex: "Obra Civil", plan: "12,3", ob: "5,7", mb: "2,8", cpob: "1,0", ti: "0,4", me: "0,2", realAcum: "8,8", real26: "3,5", comp26: "5,3", capex26: "8,8", saldo: "3,5", pct: "22,3%", status: "ok" },
];

const getProgressPercent = (pct) => Number(String(pct).replace("%", "").replace(",", "."));

const formatCurrencyBRL = (valueInMillions) => {
  const numericValue = Number(String(valueInMillions).replace(".", "").replace(",", "."));
  const amount = numericValue * 1000000;

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

const financialDetails = [
  ["$ Planejado", "plan"],
  ["$ OB", "ob"],
  ["$ MB", "mb"],
  ["$ CPOB", "cpob"],
  ["$ TI", "ti"],
  ["$ ME", "me"],
  ["$ Real. Acum.", "realAcum"],
  ["$ Real. 2026", "real26"],
  ["$ Comp. 2026", "comp26"],
  ["CAPEX 2026", "capex26"],
];

export default function RecursosTab() {
  const [expanded, setExpanded] = useState("PRJ-003");

  const toggleRow = (num) => {
    setExpanded((current) => (current === num ? null : num));
  };

  return (
    <>
      <div className="resource-kpi-strip card">
        {kpis.map(([Icon, bg, title, value, change]) => (
          <div className="resource-kpi-item" key={title}>
            <div className={`kpi-ico ${bg}`}><Icon /></div>
            <div>
              <div className="kpi-title">{title}</div>
              <div className="kpi-value">{value}</div>
              <div className="kpi-change">{change}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card table-card resource-table-card">
        <div className="table-head resource-table-head">
          <h2>Recursos por Projeto</h2>
          <div className="tools">
            <label className="search"><Search /><input placeholder="Buscar projeto..." /></label>
            <button className="btn-filter"><SlidersHorizontal />Filtros</button>
          </div>
        </div>

        <div className="resource-table-wrap">
          <table className="table resource-table">
            <thead>
              <tr>
                <th></th>
                <th>Nº Projeto</th>
                <th>PEP/CC</th>
                <th>Centro de Custo</th>
                <th>Unidade</th>
                <th>Obras e Projetos</th>
                <th>Classificação</th>
                <th>% Consumido</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const isOpen = expanded === r.num;
                return (
                  <React.Fragment key={r.num}>
                    <tr className={isOpen ? "resource-row resource-row--open" : "resource-row"}>
                      <td>
                        <button
                          className="expand-btn"
                          onClick={() => toggleRow(r.num)}
                          aria-label={isOpen ? "Recolher detalhes" : "Expandir detalhes"}
                        >
                          {isOpen ? <ChevronDown /> : <ChevronRight />}
                        </button>
                      </td>
                      <td>{r.num}</td>
                      <td>{r.pep}</td>
                      <td>{r.cc}</td>
                      <td>{r.unidade}</td>
                      <td>{r.nome}</td>
                      <td><span className={`resource-chip ${r.capex.toLowerCase().replaceAll(" ", "-")}`}>{r.capex}</span></td>
                      <td>
                        <div className="consumed-progress">
                          <span className="consumed-percent">{r.pct}</span>
                          <div className="consumed-bar" aria-label={`Consumo financeiro ${r.pct}`}>
                            <span
                              className={`consumed-bar-fill consumed-bar-fill-${r.status}`}
                              style={{ width: `${getProgressPercent(r.pct)}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td><MoreVertical /></td>
                    </tr>

                    {isOpen && (
                      <tr className="resource-detail-row">
                        <td colSpan="9">
                          <div className="resource-detail-panel">
                            <div className="resource-detail-title">
                              <strong>Detalhamento Financeiro</strong>
                            </div>

                            <div className="resource-detail-grid">
                              {financialDetails.map(([label, key]) => (
                                <div className="resource-detail-item" key={key}>
                                  <span>{label}</span>
                                  <strong>{formatCurrencyBRL(r[key])}</strong>
                                </div>
                              ))}
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <span>Mostrando 1 a 5 de 24 projetos</span>
          <div className="pages">
            <button className="page-btn">‹</button>
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn">3</button>
            <span>...</span>
            <button className="page-btn">5</button>
            <button className="page-btn">›</button>
          </div>
        </div>
      </div>
    </>
  );
}
