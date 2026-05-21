import React from "react";
import {
  Folder, DollarSign, PieChart, Flag, TriangleAlert,
  Search, SlidersHorizontal, MoreVertical, ChevronLeft, ChevronRight,
} from "lucide-react";

const kpis = [
  [Folder,        "blue-bg",   "Projetos Ativos",   "24",          "+3 em relação ao mês anterior"],
  [DollarSign,    "green-bg",  "Orçamento Total",   "R$ 245,8 mi", "+8,2% em relação ao mês anterior"],
  [PieChart,      "purple-bg", "% Planejado",       "68%",         "+5 p.p. em relação ao mês anterior"],
  [Flag,          "yellow-bg", "Marcos Concluídos", "37",          "+6 em relação ao mês anterior"],
  [TriangleAlert, "red-bg",    "Riscos Abertos",    "12",          "-2 em relação ao mês anterior"],
];

const bars = [
  ["Hospital Itaim – Torre Norte", 75],
  ["Hospital Itaim – Expansão",    62],
  ["Unidade Paulista",             58],
  ["Centro de Diagnósticos",       41],
  ["Subestação Elétrica",          33],
];

const rows = [
  ["Hospital Itaim – Torre Norte", "Infraestrutura", "12/01/2024", "30/06/2025", "75%", "No prazo", "ok"],
  ["Hospital Itaim – Expansão",    "Obras Civis",    "05/02/2024", "15/08/2025", "62%", "Atenção",  "warn"],
  ["Unidade Paulista",             "Instalações",    "20/03/2024", "10/09/2025", "58%", "Atenção",  "warn"],
  ["Centro de Diagnósticos",       "Infraestrutura", "15/04/2024", "20/11/2025", "41%", "Atenção",  "warn"],
  ["Subestação Elétrica",          "Engenharia",     "10/05/2024", "05/12/2025", "33%", "Atrasado", "late"],
];

export default function VisaoGeralTab() {
  return (
    <>
      <div className="kpis">
        {kpis.map(([Icon, bg, title, value, change]) => (
          <div className="card kpi" key={title}>
            <div className={`kpi-ico ${bg}`}><Icon /></div>
            <div>
              <div className="kpi-title">{title}</div>
              <div className="kpi-value">{value}</div>
              <div className="kpi-change">{change}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="card panel">
          <div className="panel-head"><h2>Avanço físico por projeto</h2><a className="link">Ver todos</a></div>
          {bars.map(([name, p]) => (
            <div className="bar-row" key={name}>
              <span>{name}</span>
              <div className="bar-track"><div className="bar-fill" style={{ width: `${p}%` }} /></div>
              <b>{p}%</b>
            </div>
          ))}
          <div className="axis">
            <span>0%</span><span>20%</span><span>40%</span><span>60%</span><span>80%</span><span>100%</span>
          </div>
        </div>

        <div className="card panel">
          <div className="panel-head"><h2>Situação dos projetos</h2><a className="link">Ver todos</a></div>
          <div className="donut-wrap">
            <div className="donut" />
            <div className="legend">
              <div className="legend-row"><span className="dot" style={{ background: "var(--green)" }} /><span>No prazo</span><b>12 (50%)</b></div>
              <div className="legend-row"><span className="dot" style={{ background: "var(--yellow)" }} /><span>Atenção</span><b>7 (29%)</b></div>
              <div className="legend-row"><span className="dot" style={{ background: "var(--red)" }} /><span>Atrasado</span><b>5 (21%)</b></div>
            </div>
          </div>
        </div>
      </div>

      <div className="card table-card">
        <div className="table-head">
          <h2>Projetos em andamento</h2>
          <div className="tools">
            <label className="search"><Search /><input placeholder="Buscar projeto..." /></label>
            <button className="btn-filter"><SlidersHorizontal />Filtros</button>
          </div>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Projeto</th><th>Área Responsável</th><th>Início</th>
              <th>Término Previsto</th><th>% Planejado</th><th>Situação</th><th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([p, a, i, f, perc, s, cls]) => (
              <tr key={p}>
                <td>{p}</td><td>{a}</td><td>{i}</td><td>{f}</td>
                <td>
                  <div className="mini-progress">
                    <span className="mini-track"><span className="mini-fill" style={{ width: perc }} /></span>
                    {perc}
                  </div>
                </td>
                <td><span className={`status ${cls}`}>{s}</span></td>
                <td><MoreVertical /></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="table-footer">
          <span>Mostrando 1 a 5 de 24 projetos</span>
          <div className="pages">
            <button className="page-btn"><ChevronLeft /></button>
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn">3</button>
            <span>...</span>
            <button className="page-btn">5</button>
            <button className="page-btn"><ChevronRight /></button>
          </div>
        </div>
      </div>
    </>
  );
}
