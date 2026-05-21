import React from "react";
import {
  Construction, Plus, HardHat, Users, TriangleAlert, PieChart,
  Search, SlidersHorizontal, MoreVertical, ChevronLeft, ChevronRight,
} from "lucide-react";
import AppLayout from "../components/AppLayout.jsx";

const kpis = [
  [HardHat,       "blue-bg",   "Obras em Execução",  "18",  "+2 em relação ao mês anterior"],
  [Users,         "green-bg",  "Equipes Ativas",      "47",  "+5 em relação ao mês anterior"],
  [TriangleAlert, "yellow-bg", "Ocorrências Abertas", "8",   "-3 em relação ao mês anterior"],
  [PieChart,      "purple-bg", "Avanço Médio",        "61%", "+4 p.p. em relação ao mês anterior"],
];

const rows = [
  ["Hospital Itaim – Torre Norte", "Estrutura",   "Equipe Alpha", "75%", "No prazo", "ok"],
  ["Hospital Itaim – Expansão",    "Alvenaria",   "Equipe Beta",  "62%", "Atenção",  "warn"],
  ["Unidade Paulista",             "Instalações", "Equipe Gamma", "58%", "Atenção",  "warn"],
  ["Centro de Diagnósticos",       "Acabamento",  "Equipe Delta", "41%", "Atenção",  "warn"],
  ["Subestação Elétrica",          "Elétrica",    "Equipe Ômega", "33%", "Atrasado", "late"],
];

export default function ExecucaoPage() {
  return (
    <AppLayout subtitle="Acompanhe a execução das obras em andamento.">
      <div className="page-head">
        <div className="title">
          <span className="title-icon"><Construction /></span>
          <h1>Execução</h1>
        </div>
        <button className="btn-primary"><Plus />Nova Ocorrência</button>
      </div>

      <div className="tabs">
        <button className="tab active">Visão Geral</button>
        <button className="tab">Obras</button>
        <button className="tab">Equipes</button>
        <button className="tab">Ocorrências</button>
        <button className="tab">Diário de Obra</button>
      </div>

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

      <div className="card table-card">
        <div className="table-head">
          <h2>Obras em execução</h2>
          <div className="tools">
            <label className="search"><Search /><input placeholder="Buscar obra..." /></label>
            <button className="btn-filter"><SlidersHorizontal />Filtros</button>
          </div>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Obra</th><th>Frente</th><th>Equipe</th>
              <th>Avanço</th><th>Situação</th><th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([obra, frente, equipe, avanco, situacao, cls]) => (
              <tr key={obra}>
                <td>{obra}</td><td>{frente}</td><td>{equipe}</td>
                <td>
                  <div className="mini-progress">
                    <span className="mini-track"><span className="mini-fill" style={{ width: avanco }} /></span>
                    {avanco}
                  </div>
                </td>
                <td><span className={`status ${cls}`}>{situacao}</span></td>
                <td><MoreVertical /></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="table-footer">
          <span>Mostrando 1 a 5 de 18 obras</span>
          <div className="pages">
            <button className="page-btn"><ChevronLeft /></button>
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn">3</button>
            <button className="page-btn"><ChevronRight /></button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
