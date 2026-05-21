import React, { useState } from "react";
import {
  DollarSign, Plus, Search, SlidersHorizontal, MoreVertical,
  ChevronLeft, ChevronRight, Download,
} from "lucide-react";
import AppLayout from "../components/AppLayout.jsx";

const TABS = [
  { id: "medicoes",   label: "Medições" },
  { id: "pagamentos", label: "Pagamentos" },
  { id: "retencoes",  label: "Retenções" },
  { id: "historico",  label: "Histórico" },
  { id: "saldo",      label: "Saldo por Projeto" },
  { id: "exportacao", label: "Exportação" },
];

const medicoes = [
  ["MED-001","PRJ-001","Construtora Delta S.A.",       "Obras Civis", "Abr/2026","R$4,2M","R$4,0M", "Aprovada",   "ok"],
  ["MED-002","PRJ-001","Elétrica Omega Ltda.",         "Instalações", "Abr/2026","R$1,8M","R$1,8M", "Aprovada",   "ok"],
  ["MED-003","PRJ-002","Construtora Delta S.A.",       "Obras Civis", "Abr/2026","R$2,6M","—",      "Em Análise", "warn"],
  ["MED-004","PRJ-003","Fornecedora Beta Materiais",   "Insumos",     "Abr/2026","R$0,9M","—",      "Contestada", "late"],
  ["MED-005","PRJ-001","Construtora Delta S.A.",       "Obras Civis", "Mai/2026","R$4,5M","—",      "Pendente",   "warn"],
];

const pagamentos = [
  ["PAG-001","Construtora Delta S.A.",     "MED-001","Abr/2026","R$3,8M", "02/05/2026","Pago",     "ok"],
  ["PAG-002","Elétrica Omega Ltda.",       "MED-002","Abr/2026","R$1,71M","05/05/2026","Pago",     "ok"],
  ["PAG-003","Construtora Delta S.A.",     "MED-003","Abr/2026","R$2,47M","—",         "Pendente", "warn"],
  ["PAG-004","Fornecedora Beta Materiais", "MED-004","Abr/2026","R$0,86M","—",         "Bloqueado","late"],
];

const retencoes = [
  ["PRJ-001","Construtora Delta S.A.",     "R$4,2M","5%","R$210K","Jan/2027","Vigente","ok"],
  ["PRJ-001","Elétrica Omega Ltda.",       "R$1,8M","5%","R$90K", "Jan/2027","Vigente","ok"],
  ["PRJ-002","Construtora Delta S.A.",     "R$2,6M","5%","R$130K","Set/2026","Vigente","ok"],
  ["PRJ-003","Fornecedora Beta Materiais", "R$0,9M","5%","R$45K", "Jun/2026","Vigente","ok"],
];

const historico = [
  ["02/05/2026","Pagamento","PRJ-001","Construtora Delta",  "R$3,8M",  "ok"],
  ["05/05/2026","Pagamento","PRJ-001","Elétrica Omega",     "R$1,71M", "ok"],
  ["28/04/2026","Medição",  "PRJ-002","Construtora Delta",  "R$2,6M",  "warn"],
  ["15/04/2026","Retenção", "PRJ-003","Beta Materiais",     "R$45K",   "ok"],
  ["10/04/2026","Medição",  "PRJ-001","Construtora Delta",  "R$4,2M",  "ok"],
  ["08/04/2026","Pagamento","PRJ-002","Elétrica Omega",     "R$0,9M",  "ok"],
];

const saldos = [
  ["PRJ-001","Ampliação Ultrassom","Hospital Itaim",      "R$98,0M","R$45,2M","R$75,2M","R$22,8M","ok"],
  ["PRJ-002","Reforma CTI Adulto", "Unidade Paulista",    "R$62,0M","R$28,3M","R$44,8M","R$17,2M","ok"],
  ["PRJ-003","Nova Subestação",    "Centro Diagnósticos", "R$45,0M","R$20,8M","R$32,1M","R$12,9M","warn"],
];

const exports = [
  ["Medições – Mês Atual",   "XLSX","Mai/2026"],
  ["Pagamentos – Acumulado", "XLSX","Jan–Mai/2026"],
  ["Retenções Ativas",       "PDF", "14/05/2026"],
  ["Saldo por Projeto",      "XLSX","14/05/2026"],
  ["Histórico Completo",     "XLSX","2025–2026"],
  ["Relatório Gerencial",    "PDF", "Mai/2026"],
];

export default function FinanceiroPage() {
  const [activeTab, setActiveTab] = useState("medicoes");

  return (
    <AppLayout subtitle="Controle financeiro de medições, pagamentos e retenções.">
      <div className="page-head">
        <div className="title">
          <span className="title-icon"><DollarSign /></span>
          <h1>Financeiro</h1>
        </div>
        <button className="btn-primary"><Plus />Nova Medição</button>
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

      {activeTab === "medicoes" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Medições</h2>
            <div className="tools">
              <label className="search"><Search /><input placeholder="Buscar medição..." /></label>
              <button className="btn-filter"><SlidersHorizontal />Filtros</button>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Nº Medição</th><th>Projeto</th><th>Fornecedor</th><th>Serviço</th>
                <th>Competência</th><th>Valor Previsto</th><th>Valor Aprovado</th><th>Status</th><th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {medicoes.map(([num, proj, forn, serv, comp, prev, aprov, status, cls]) => (
                <tr key={num}>
                  <td style={{ fontFamily: "monospace" }}>{num}</td>
                  <td>{proj}</td><td>{forn}</td><td>{serv}</td><td>{comp}</td>
                  <td>{prev}</td><td>{aprov}</td>
                  <td><span className={`status ${cls}`}>{status}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-footer">
            <span>Mostrando 1 a 5 de 48 medições</span>
            <div className="pages">
              <button className="page-btn"><ChevronLeft /></button>
              <button className="page-btn active">1</button>
              <button className="page-btn">2</button>
              <button className="page-btn"><ChevronRight /></button>
            </div>
          </div>
        </div>
      )}

      {activeTab === "pagamentos" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Pagamentos</h2>
            <div className="tools">
              <label className="search"><Search /><input placeholder="Buscar pagamento..." /></label>
              <button className="btn-filter"><SlidersHorizontal />Filtros</button>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Nº Pagamento</th><th>Fornecedor</th><th>Ref. Medição</th>
                <th>Competência</th><th>Valor Líquido</th><th>Data Pagamento</th><th>Status</th><th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {pagamentos.map(([num, forn, med, comp, valor, data, status, cls]) => (
                <tr key={num}>
                  <td style={{ fontFamily: "monospace" }}>{num}</td>
                  <td>{forn}</td>
                  <td style={{ fontFamily: "monospace" }}>{med}</td>
                  <td>{comp}</td><td>{valor}</td><td>{data}</td>
                  <td><span className={`status ${cls}`}>{status}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-footer"><span>4 pagamentos</span></div>
        </div>
      )}

      {activeTab === "retencoes" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Retenções Contratuais</h2>
            <div className="tools">
              <button className="btn-filter"><SlidersHorizontal />Filtros</button>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Projeto</th><th>Fornecedor</th><th>Base de Cálculo</th>
                <th>%</th><th>Valor Retido</th><th>Liberação Prevista</th><th>Status</th><th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {retencoes.map(([proj, forn, base, pct, valor, lib, status, cls], i) => (
                <tr key={i}>
                  <td>{proj}</td><td>{forn}</td><td>{base}</td>
                  <td>{pct}</td><td><b>{valor}</b></td><td>{lib}</td>
                  <td><span className={`status ${cls}`}>{status}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-footer"><span>4 retenções ativas · Total retido: R$475K</span></div>
        </div>
      )}

      {activeTab === "historico" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Histórico Financeiro</h2>
            <div className="tools">
              <button className="btn-filter"><Download size={16} />Exportar</button>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr><th>Data</th><th>Tipo</th><th>Projeto</th><th>Fornecedor</th><th>Valor</th><th>Status</th></tr>
            </thead>
            <tbody>
              {historico.map(([data, tipo, proj, forn, valor, cls], i) => (
                <tr key={i}>
                  <td>{data}</td><td>{tipo}</td><td>{proj}</td><td>{forn}</td><td>{valor}</td>
                  <td><span className={`status ${cls}`}>{cls === "ok" ? "Concluído" : "Pendente"}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-footer"><span>6 movimentações</span></div>
        </div>
      )}

      {activeTab === "saldo" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Saldo por Projeto</h2>
            <div className="tools">
              <button className="btn-filter"><Download size={16} />Exportar</button>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Projeto</th><th>Obra</th><th>Unidade</th>
                <th>Orçamento</th><th>Comprometido</th><th>Realizado</th><th>Saldo Disponível</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {saldos.map(([proj, obra, unid, orc, comp, real, saldo, cls]) => (
                <tr key={proj}>
                  <td>{proj}</td><td>{obra}</td><td>{unid}</td>
                  <td>{orc}</td><td>{comp}</td><td>{real}</td>
                  <td><b style={{ color: cls === "ok" ? "var(--green)" : "var(--yellow)" }}>{saldo}</b></td>
                  <td><span className={`status ${cls}`}>{cls === "ok" ? "No prazo" : "Atenção"}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "exportacao" && (
        <div className="card panel">
          <div className="panel-head"><h2>Exportação de Dados</h2></div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginTop: 8 }}>
            {exports.map(([nome, tipo, periodo]) => (
              <div key={nome} style={{ border: "1px solid var(--line)", borderRadius: 8, padding: 18 }}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>{nome}</div>
                <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 12 }}>{tipo} · {periodo}</div>
                <button className="btn-filter" style={{ width: "100%", justifyContent: "center" }}>
                  <Download size={14} />Baixar
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </AppLayout>
  );
}
