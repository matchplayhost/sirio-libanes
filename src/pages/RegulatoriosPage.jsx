import React, { useState } from "react";
import {
  ClipboardList, Plus, FileCheck, Clock, AlertTriangle, CheckCircle,
  Search, SlidersHorizontal, MoreVertical, ChevronLeft, ChevronRight,
} from "lucide-react";
import AppLayout from "../components/AppLayout.jsx";

const TABS = [
  { id: "cronograma",   label: "Cronograma Regulatório" },
  { id: "avcb",         label: "AVCB" },
  { id: "vigilancia",   label: "Vigilância Sanitária" },
  { id: "alvaras",      label: "Alvarás" },
  { id: "licencas",     label: "Licenças" },
  { id: "pendencias",   label: "Pendências Regulatórias" },
  { id: "aprovacoes",   label: "Aprovações" },
];

const kpis = [
  [ClipboardList, "blue-bg",   "Processos Ativos",       "34", "+4 este mês"],
  [Clock,         "yellow-bg", "Pendentes de Aprovação", "11", "Aguardando órgão"],
  [FileCheck,     "green-bg",  "Aprovados",              "19", "55,9% do total"],
  [AlertTriangle, "red-bg",    "Vencidos / Em Risco",    "4",  "Requerem ação imediata"],
];

const cronograma = [
  ["PRJ-001","Ampliação Ultrassom","Hospital Itaim",     "Licença de Obra",          "ANVISA",       "31/03/2025","31/03/2025","ok",   "Aprovado"],
  ["PRJ-001","Ampliação Ultrassom","Hospital Itaim",     "Habite-se Parcial",         "Prefeitura SP","30/06/2025","—",         "warn", "Em análise"],
  ["PRJ-002","Reforma CTI Adulto", "Unidade Paulista",   "Alvará de Reforma",         "Prefeitura SP","30/04/2025","14/05/2025","late", "Atrasado"],
  ["PRJ-002","Reforma CTI Adulto", "Unidade Paulista",   "Aprovação Corpo Bombeiros", "CBPMESP",      "15/05/2025","—",         "warn", "Em análise"],
  ["PRJ-003","Subestação B",       "Centro Diagnósticos","Autorização Concessionária","ENEL",         "15/01/2025","10/02/2025","late", "Aprovado c/ atraso"],
  ["PRJ-003","Subestação B",       "Centro Diagnósticos","Laudo Elétrico NR-10",      "INMETRO",      "28/02/2025","28/02/2025","ok",   "Aprovado"],
];

const avcb = [
  ["AVCB-001","Hospital Itaim",       "Torre A","CBPMESP","Jan/2024","Jan/2026","Vigente",   "ok"],
  ["AVCB-002","Hospital Itaim",       "Torre B","CBPMESP","Mar/2024","Mar/2026","Vigente",   "ok"],
  ["AVCB-003","Unidade Paulista",     "Bloco C","CBPMESP","—",       "—",       "Em análise","warn"],
  ["AVCB-004","Centro Diagnósticos",  "Bloco D","CBPMESP","Out/2023","Out/2025","A vencer",  "warn"],
];

const vigilancia = [
  ["VIG-001","Hospital Itaim",       "Licença Sanitária","VISA SP","Jan/2024","Jan/2026","Vigente",   "ok"],
  ["VIG-002","Unidade Paulista",     "Licença Sanitária","VISA SP","Mar/2025","—",       "Em análise","warn"],
  ["VIG-003","Centro Diagnósticos",  "Alvará Sanitário", "VISA SP","Out/2023","Out/2025","A vencer",  "warn"],
];

const alvaras = [
  ["ALV-001","PRJ-001","Hospital Itaim",      "Alvará de Reforma","Prefeitura SP","Jan/2025","Dez/2025","Vigente","ok"],
  ["ALV-002","PRJ-002","Unidade Paulista",    "Alvará de Reforma","Prefeitura SP","—",       "—",       "Pendente","warn"],
  ["ALV-003","PRJ-003","Centro Diagnósticos", "Alvará de Instalação","Prefeitura SP","Nov/2024","Nov/2025","A vencer","warn"],
];

const licencas = [
  ["LIC-001","PRJ-001","Ampliação Ultrassom","ANVISA","Licença de Funcionamento","Mar/2025","Mar/2026","Vigente","ok"],
  ["LIC-002","PRJ-003","Subestação B",       "ENEL",  "Autorização de Ligação",  "Fev/2025","Fev/2026","Vigente","ok"],
  ["LIC-003","PRJ-002","Reforma CTI",        "INMETRO","Certificação NR-10",     "—",       "—",       "Pendente","warn"],
];

const pendencias = [
  ["PND-001","PRJ-002","Unidade Paulista",    "Alvará de Reforma não emitido",      "Prefeitura SP","Crítico","late"],
  ["PND-002","PRJ-001","Hospital Itaim",      "Habite-se parcial em análise",       "Prefeitura SP","Atenção","warn"],
  ["PND-003","PRJ-004","Centro Diagnósticos", "AVCB a vencer em 30 dias",           "CBPMESP","Atenção","warn"],
  ["PND-004","PRJ-002","Unidade Paulista",    "Certif. NR-10 pendente para INMETRO","INMETRO","Normal","ok"],
];

const aprovacoes = [
  ["APR-001","PRJ-001","Licença ANVISA",         "31/03/2025","Aprovado","ok"],
  ["APR-002","PRJ-001","Laudo NR-35",            "15/02/2025","Aprovado","ok"],
  ["APR-003","PRJ-003","Autorização ENEL",       "10/02/2025","Aprovado c/ restrição","warn"],
  ["APR-004","PRJ-002","Alvará de Reforma",      "14/05/2025","Reprovado","late"],
  ["APR-005","PRJ-003","Laudo Elétrico INMETRO", "28/02/2025","Aprovado","ok"],
];

export default function RegulatoriosPage() {
  const [activeTab, setActiveTab] = useState("cronograma");

  return (
    <AppLayout subtitle="Controle de licenças, alvarás e processos regulatórios.">
      <div className="page-head">
        <div className="title">
          <span className="title-icon"><ClipboardList /></span>
          <h1>Regulatórios</h1>
        </div>
        <button className="btn-primary"><Plus />Novo Processo</button>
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

      {activeTab === "cronograma" && (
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
          <div className="card table-card">
            <div className="table-head">
              <h2>Cronograma Regulatório</h2>
              <div className="tools">
                <label className="search"><Search /><input placeholder="Buscar processo..." /></label>
                <button className="btn-filter"><SlidersHorizontal />Filtros</button>
              </div>
            </div>
            <table className="table">
              <thead>
                <tr><th>Projeto</th><th>Obra</th><th>Unidade</th><th>Documento</th><th>Órgão</th><th>Prazo Previsto</th><th>Data Emissão</th><th>Status</th><th>Ações</th></tr>
              </thead>
              <tbody>
                {cronograma.map(([proj, obra, unid, doc, orgao, prazo, emissao, cls, label]) => (
                  <tr key={proj+doc}>
                    <td>{proj}</td><td>{obra}</td><td>{unid}</td>
                    <td style={{ fontWeight: 500 }}>{doc}</td><td>{orgao}</td>
                    <td>{prazo}</td><td>{emissao}</td>
                    <td><span className={`status ${cls}`}>{label}</span></td>
                    <td><MoreVertical /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="table-footer">
              <span>Mostrando 1 a 6 de 34 processos</span>
              <div className="pages">
                <button className="page-btn"><ChevronLeft /></button>
                <button className="page-btn active">1</button>
                <button className="page-btn">2</button>
                <button className="page-btn">3</button>
                <button className="page-btn"><ChevronRight /></button>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === "avcb" && (
        <div className="card table-card">
          <div className="table-head"><h2>AVCB – Auto de Vistoria do Corpo de Bombeiros</h2>
            <div className="tools"><label className="search"><Search /><input placeholder="Buscar AVCB..." /></label></div>
          </div>
          <table className="table">
            <thead><tr><th>Cód.</th><th>Unidade</th><th>Bloco</th><th>Órgão</th><th>Emissão</th><th>Vencimento</th><th>Status</th><th>Ações</th></tr></thead>
            <tbody>
              {avcb.map(([cod, unid, bloco, orgao, emissao, venc, status, cls]) => (
                <tr key={cod}>
                  <td style={{ fontFamily: "monospace" }}>{cod}</td>
                  <td>{unid}</td><td>{bloco}</td><td>{orgao}</td><td>{emissao}</td><td>{venc}</td>
                  <td><span className={`status ${cls}`}>{status}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "vigilancia" && (
        <div className="card table-card">
          <div className="table-head"><h2>Vigilância Sanitária</h2>
            <div className="tools"><label className="search"><Search /><input placeholder="Buscar..." /></label></div>
          </div>
          <table className="table">
            <thead><tr><th>Cód.</th><th>Unidade</th><th>Tipo</th><th>Órgão</th><th>Emissão</th><th>Vencimento</th><th>Status</th><th>Ações</th></tr></thead>
            <tbody>
              {vigilancia.map(([cod, unid, tipo, orgao, emissao, venc, status, cls]) => (
                <tr key={cod}>
                  <td style={{ fontFamily: "monospace" }}>{cod}</td>
                  <td>{unid}</td><td>{tipo}</td><td>{orgao}</td><td>{emissao}</td><td>{venc}</td>
                  <td><span className={`status ${cls}`}>{status}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "alvaras" && (
        <div className="card table-card">
          <div className="table-head"><h2>Alvarás</h2>
            <div className="tools"><label className="search"><Search /><input placeholder="Buscar alvará..." /></label></div>
          </div>
          <table className="table">
            <thead><tr><th>Cód.</th><th>Projeto</th><th>Unidade</th><th>Tipo</th><th>Órgão</th><th>Emissão</th><th>Vencimento</th><th>Status</th><th>Ações</th></tr></thead>
            <tbody>
              {alvaras.map(([cod, proj, unid, tipo, orgao, emissao, venc, status, cls]) => (
                <tr key={cod}>
                  <td style={{ fontFamily: "monospace" }}>{cod}</td>
                  <td>{proj}</td><td>{unid}</td><td>{tipo}</td><td>{orgao}</td><td>{emissao}</td><td>{venc}</td>
                  <td><span className={`status ${cls}`}>{status}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "licencas" && (
        <div className="card table-card">
          <div className="table-head"><h2>Licenças</h2>
            <div className="tools"><label className="search"><Search /><input placeholder="Buscar licença..." /></label></div>
          </div>
          <table className="table">
            <thead><tr><th>Cód.</th><th>Projeto</th><th>Obra</th><th>Órgão</th><th>Tipo</th><th>Emissão</th><th>Vencimento</th><th>Status</th><th>Ações</th></tr></thead>
            <tbody>
              {licencas.map(([cod, proj, obra, orgao, tipo, emissao, venc, status, cls]) => (
                <tr key={cod}>
                  <td style={{ fontFamily: "monospace" }}>{cod}</td>
                  <td>{proj}</td><td>{obra}</td><td>{orgao}</td><td>{tipo}</td><td>{emissao}</td><td>{venc}</td>
                  <td><span className={`status ${cls}`}>{status}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "pendencias" && (
        <div className="card table-card">
          <div className="table-head"><h2>Pendências Regulatórias</h2>
            <div className="tools"><label className="search"><Search /><input placeholder="Buscar pendência..." /></label></div>
          </div>
          <table className="table">
            <thead><tr><th>Cód.</th><th>Projeto</th><th>Unidade</th><th>Descrição</th><th>Órgão</th><th>Prioridade</th><th>Ações</th></tr></thead>
            <tbody>
              {pendencias.map(([cod, proj, unid, desc, orgao, prior, cls]) => (
                <tr key={cod}>
                  <td style={{ fontFamily: "monospace" }}>{cod}</td>
                  <td>{proj}</td><td>{unid}</td>
                  <td style={{ fontWeight: 500 }}>{desc}</td>
                  <td>{orgao}</td>
                  <td><span className={`status ${cls}`}>{prior}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "aprovacoes" && (
        <div className="card table-card">
          <div className="table-head"><h2>Histórico de Aprovações</h2>
            <div className="tools"><label className="search"><Search /><input placeholder="Buscar aprovação..." /></label></div>
          </div>
          <table className="table">
            <thead><tr><th>Cód.</th><th>Projeto</th><th>Documento</th><th>Data</th><th>Resultado</th><th>Ações</th></tr></thead>
            <tbody>
              {aprovacoes.map(([cod, proj, doc, data, resultado, cls]) => (
                <tr key={cod}>
                  <td style={{ fontFamily: "monospace" }}>{cod}</td>
                  <td>{proj}</td>
                  <td style={{ fontWeight: 500 }}>{doc}</td>
                  <td>{data}</td>
                  <td><span className={`status ${cls}`}>{resultado}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AppLayout>
  );
}
