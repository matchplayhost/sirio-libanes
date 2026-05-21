import React, { useState } from "react";
import {
  BarChart3, Plus, TrendingUp, Activity, Target, AlertTriangle,
  Search, SlidersHorizontal, MoreVertical, ChevronLeft, ChevronRight,
} from "lucide-react";
import AppLayout from "../components/AppLayout.jsx";

const TABS = [
  { id: "planejamento",  label: "Planejamento" },
  { id: "projetos",      label: "Projetos" },
  { id: "obras",         label: "Obras" },
  { id: "financeiro",    label: "Financeiro" },
  { id: "regulatorios",  label: "Regulatórios" },
  { id: "fornecedores",  label: "Fornecedores" },
];

const kpis = [
  [TrendingUp,    "green-bg",  "IDP (Índice de Desempenho de Prazo)", "0,94","Meta: ≥ 0,95"],
  [Activity,      "blue-bg",   "IDC (Índice de Desempenho de Custo)", "1,03","Acima da meta"],
  [Target,        "purple-bg", "Avanço Físico Médio",                 "61%", "+4 p.p. no mês"],
  [AlertTriangle, "yellow-bg", "SPI (Schedule Performance Index)",    "0,91","Atenção requerida"],
];

const bars = [
  ["Hospital Itaim – Torre Norte", 75],
  ["Hospital Itaim – Expansão",    62],
  ["Unidade Paulista",             58],
  ["Centro de Diagnósticos",       41],
  ["Subestação Elétrica",          33],
];

const projTable = [
  ["Hospital Itaim – Torre Norte","0,97","1,05","75%","0,97","No prazo","ok"],
  ["Hospital Itaim – Expansão",   "0,91","1,02","62%","0,91","Atenção",  "warn"],
  ["Unidade Paulista",            "0,88","0,98","58%","0,88","Atenção",  "warn"],
  ["Centro de Diagnósticos",      "0,85","1,01","41%","0,85","Atenção",  "warn"],
  ["Subestação Elétrica",         "0,71","0,94","33%","0,71","Atrasado", "late"],
];

const obrasTable = [
  ["Estrutura – Torre Norte",     "18","5","23","ok",  "78%","Equipe Alpha"],
  ["Alvenaria – Expansão",        "22","8","30","warn", "62%","Equipe Beta"],
  ["Instalações – Paulista",      "15","6","21","warn", "58%","Equipe Gamma"],
  ["Acabamento – Diagnósticos",   "12","7","19","warn", "41%","Equipe Delta"],
  ["Elétrica – Subestação",       "9", "11","20","late","33%","Equipe Ômega"],
];

const finTable = [
  ["PRJ-001","R$98,0M","R$45,2M","R$75,2M","76,7%","R$22,8M","ok"],
  ["PRJ-002","R$62,0M","R$28,3M","R$44,8M","72,3%","R$17,2M","ok"],
  ["PRJ-003","R$45,0M","R$20,8M","R$32,1M","71,3%","R$12,9M","warn"],
];

const regTable = [
  ["PRJ-001","Hospital Itaim",       "8","7","1","0","87,5%","ok"],
  ["PRJ-002","Unidade Paulista",     "6","4","2","0","66,7%","warn"],
  ["PRJ-003","Centro Diagnósticos",  "5","3","1","1","60,0%","late"],
];

const fornTable = [
  ["Construtora Delta S.A.", "18","R$124,2M","4.7","97%","ok"],
  ["Elétrica Omega Ltda.",   "9", "R$38,5M", "4.5","94%","ok"],
  ["Beta Materiais",         "24","R$12,8M", "4.2","88%","warn"],
  ["Gamma Engenharia",       "6", "R$7,3M",  "3.8","79%","warn"],
];

export default function IndicadoresPage() {
  const [activeTab, setActiveTab] = useState("planejamento");

  return (
    <AppLayout subtitle="Indicadores de desempenho das obras e projetos.">
      <div className="page-head">
        <div className="title">
          <span className="title-icon"><BarChart3 /></span>
          <h1>Indicadores</h1>
        </div>
        <button className="btn-primary"><Plus />Novo Relatório</button>
      </div>

      <div className="tabs">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            className={`tab ${activeTab === id ? "active" : ""}`}
            onClick={() => setActiveTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {activeTab === "planejamento" && (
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
          <div className="card panel" style={{ marginBottom: 24 }}>
            <div className="panel-head"><h2>Avanço físico acumulado por projeto</h2><a className="link" href="#">Ver detalhes</a></div>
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
        </>
      )}

      {activeTab === "projetos" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Indicadores por Projeto</h2>
            <div className="tools">
              <label className="search"><Search /><input placeholder="Buscar projeto..." /></label>
              <button className="btn-filter"><SlidersHorizontal />Filtros</button>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr><th>Projeto</th><th>IDP</th><th>IDC</th><th>Avanço</th><th>SPI</th><th>Situação</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {projTable.map(([proj, idp, idc, av, spi, sit, cls]) => (
                <tr key={proj}>
                  <td>{proj}</td><td>{idp}</td><td>{idc}</td>
                  <td>
                    <div className="mini-progress">
                      <span className="mini-track"><span className="mini-fill" style={{ width: av }} /></span>
                      {av}
                    </div>
                  </td>
                  <td>{spi}</td>
                  <td><span className={`status ${cls}`}>{sit}</span></td>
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
              <button className="page-btn"><ChevronRight /></button>
            </div>
          </div>
        </div>
      )}

      {activeTab === "obras" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Indicadores de Obras</h2>
            <div className="tools">
              <label className="search"><Search /><input placeholder="Buscar obra..." /></label>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr><th>Frente</th><th>Atividades Prev.</th><th>Atividades Exec.</th><th>Total</th><th>Status</th><th>Avanço</th><th>Equipe</th></tr>
            </thead>
            <tbody>
              {obrasTable.map(([frente, prev, exec, total, cls, av, equipe]) => (
                <tr key={frente}>
                  <td style={{ fontWeight: 500 }}>{frente}</td>
                  <td>{prev}</td><td>{exec}</td><td>{total}</td>
                  <td><span className={`status ${cls}`}>{cls === "ok" ? "No prazo" : cls === "warn" ? "Atenção" : "Atrasado"}</span></td>
                  <td>
                    <div className="mini-progress">
                      <span className="mini-track"><span className="mini-fill" style={{ width: av }} /></span>
                      {av}
                    </div>
                  </td>
                  <td>{equipe}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "financeiro" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Indicadores Financeiros</h2>
            <div className="tools"><button className="btn-filter"><SlidersHorizontal />Filtros</button></div>
          </div>
          <table className="table">
            <thead>
              <tr><th>Projeto</th><th>Orçamento</th><th>Comprometido</th><th>Realizado</th><th>% Realizado</th><th>Saldo</th><th>Status</th></tr>
            </thead>
            <tbody>
              {finTable.map(([proj, orc, comp, real, pct, saldo, cls]) => (
                <tr key={proj}>
                  <td>{proj}</td><td>{orc}</td><td>{comp}</td><td>{real}</td><td>{pct}</td>
                  <td><b style={{ color: cls === "ok" ? "var(--green)" : "var(--yellow)" }}>{saldo}</b></td>
                  <td><span className={`status ${cls}`}>{cls === "ok" ? "No prazo" : "Atenção"}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "regulatorios" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Indicadores Regulatórios</h2>
          </div>
          <table className="table">
            <thead>
              <tr><th>Projeto</th><th>Unidade</th><th>Total Processos</th><th>Aprovados</th><th>Em Análise</th><th>Vencidos</th><th>Taxa Aprovação</th><th>Status</th></tr>
            </thead>
            <tbody>
              {regTable.map(([proj, unid, total, aprov, analise, venc, taxa, cls]) => (
                <tr key={proj}>
                  <td>{proj}</td><td>{unid}</td><td>{total}</td>
                  <td style={{ color: "var(--green)", fontWeight: 600 }}>{aprov}</td>
                  <td style={{ color: "var(--yellow)", fontWeight: 600 }}>{analise}</td>
                  <td style={{ color: "var(--red)", fontWeight: 600 }}>{venc}</td>
                  <td>{taxa}</td>
                  <td><span className={`status ${cls}`}>{cls === "ok" ? "Regular" : cls === "warn" ? "Atenção" : "Crítico"}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "fornecedores" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Indicadores de Fornecedores</h2>
          </div>
          <table className="table">
            <thead>
              <tr><th>Fornecedor</th><th>Contratos</th><th>Volume Total</th><th>Avaliação</th><th>Pontualidade</th><th>Status</th></tr>
            </thead>
            <tbody>
              {fornTable.map(([nome, ct, vol, nota, pont, cls]) => (
                <tr key={nome}>
                  <td style={{ fontWeight: 600 }}>{nome}</td>
                  <td>{ct} contratos</td>
                  <td>{vol}</td>
                  <td><span style={{ color: "#f0a400", fontWeight: 700 }}>★ {nota}</span></td>
                  <td>{pont}</td>
                  <td><span className={`status ${cls}`}>{cls === "ok" ? "Ótimo" : "Regular"}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AppLayout>
  );
}
