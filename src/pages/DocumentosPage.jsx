import React, { useState } from "react";
import {
  FileText, Plus, File, FileCheck, Clock, FolderOpen,
  Search, SlidersHorizontal, MoreVertical, ChevronLeft, ChevronRight,
  Download,
} from "lucide-react";
import AppLayout from "../components/AppLayout.jsx";

const TABS = [
  { id: "contratos",    label: "Contratos" },
  { id: "projetos",     label: "Projetos" },
  { id: "notas",        label: "Notas Fiscais" },
  { id: "asbuilt",      label: "As Built" },
  { id: "fotos",        label: "Fotos" },
  { id: "laudos",       label: "Laudos" },
  { id: "regulatorios", label: "Arquivos Regulatórios" },
];

const kpis = [
  [File,      "blue-bg",   "Total de Documentos",    "348", "+12 este mês"],
  [Clock,     "yellow-bg", "Pendentes de Aprovação", "23",  "Aguardando revisão"],
  [FileCheck, "green-bg",  "Aprovados",              "291", "83,6% do total"],
  [FolderOpen,"purple-bg", "Em Revisão",             "34",  "9,8% do total"],
];

const contratos = [
  ["CT-001","Construtora Delta S.A.",       "Obras Civis", "01/01/2025","31/12/2026","R$45,2M","Rev. 02","Vigente","ok"],
  ["CT-002","Elétrica Omega Ltda.",         "Instalações", "01/03/2025","30/06/2026","R$12,8M","Rev. 01","Vigente","ok"],
  ["CT-003","Fornecedora Beta Materiais",   "Insumos",     "01/02/2025","31/01/2026","R$3,4M", "Rev. 01","A vencer","warn"],
  ["CT-004","Consultoria Gamma Engenharia", "Consultoria", "01/04/2024","31/03/2025","R$1,9M", "Rev. 00","Encerrado","late"],
];

const projetos = [
  ["Projeto Executivo – Torre Norte",   "Executivo",   "Rev. 03","12/01/2024","Aprovado",   "ok"],
  ["Memorial Descritivo – Expansão",    "Memorial",    "Rev. 01","05/02/2024","Em Revisão", "warn"],
  ["Planta Baixa – Unidade Paulista",   "Planta",      "Rev. 02","20/03/2024","Aprovado",   "ok"],
  ["Projeto Hidrossanitário – CTI",     "Hidráulico",  "Rev. 00","15/04/2024","Pendente",   "warn"],
  ["Projeto Elétrico – Subestação B",   "Elétrico",    "Rev. 01","10/05/2024","Aprovado",   "ok"],
];

const notas = [
  ["NF-001","Construtora Delta S.A.", "R$3,8M", "01/05/2026","Abr/2026","Paga","ok"],
  ["NF-002","Elétrica Omega Ltda.",   "R$1,71M","05/05/2026","Abr/2026","Paga","ok"],
  ["NF-003","Beta Materiais",         "R$0,9M", "—",         "Abr/2026","Pendente","warn"],
  ["NF-004","Gamma Engenharia",       "R$0,4M", "—",         "Abr/2026","Contestada","late"],
];

const asbuilt = [
  ["AS-001","PRJ-001","Hospital Itaim – Torre Norte","Estrutural",  "Rev. 00","10/05/2026","ok",  "Entregue"],
  ["AS-002","PRJ-001","Hospital Itaim – Expansão",   "Elétrico",    "Rev. 00","08/05/2026","ok",  "Entregue"],
  ["AS-003","PRJ-002","Unidade Paulista",             "Hidráulico",  "—",      "—",         "warn","Pendente"],
  ["AS-004","PRJ-003","Subestação Elétrica B",        "Subestação",  "—",      "—",         "late","Atrasado"],
];

const fotos = [
  ["PRJ-001","Hospital Itaim – Torre Norte","Estrutura",   "10/05/2026","48 fotos","ok"],
  ["PRJ-001","Hospital Itaim – Expansão",   "Alvenaria",   "08/05/2026","32 fotos","ok"],
  ["PRJ-002","Unidade Paulista",            "Instalações", "07/05/2026","21 fotos","ok"],
  ["PRJ-003","Subestação Elétrica B",       "Elétrica",    "06/05/2026","15 fotos","ok"],
];

const laudos = [
  ["Laudo Elétrico – Subestação",     "Elétrico",   "Rev. 00","15/04/2024","Pendente", "warn"],
  ["Laudo Estrutural – Torre Norte",  "Estrutural", "Rev. 01","20/03/2024","Aprovado",  "ok"],
  ["Laudo NR-10 – Equipe Elétrica",   "SST",        "Rev. 00","28/02/2025","Aprovado",  "ok"],
  ["Laudo Geotécnico – Fundações",    "Geotécnico", "Rev. 00","10/01/2025","Aprovado",  "ok"],
];

const regulatorios = [
  ["Licença ANVISA – Ampliação US",   "Licença",  "PRJ-001","Mar/2025","Vigente", "ok"],
  ["AVCB – Hospital Itaim",           "AVCB",     "PRJ-001","Jan/2026","Vigente", "ok"],
  ["Alvará de Reforma – CTI",         "Alvará",   "PRJ-002","—",       "Pendente","warn"],
  ["Autorização ENEL – Subestação",   "Autorização","PRJ-003","Fev/2025","Vigente","ok"],
];

export default function DocumentosPage() {
  const [activeTab, setActiveTab] = useState("contratos");

  return (
    <AppLayout subtitle="Gestão de documentos técnicos e registros das obras.">
      <div className="page-head">
        <div className="title">
          <span className="title-icon"><FileText /></span>
          <h1>Documentos</h1>
        </div>
        <button className="btn-primary"><Plus />Novo Documento</button>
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

      {activeTab === "contratos" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Contratos</h2>
            <div className="tools">
              <label className="search"><Search /><input placeholder="Buscar contrato..." /></label>
              <button className="btn-filter"><Download size={16} />Exportar</button>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr><th>Nº Contrato</th><th>Fornecedor</th><th>Segmento</th><th>Início</th><th>Término</th><th>Valor</th><th>Revisão</th><th>Status</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {contratos.map(([ct, forn, seg, ini, fim, valor, rev, status, cls]) => (
                <tr key={ct}>
                  <td style={{ fontFamily: "monospace" }}>{ct}</td>
                  <td>{forn}</td><td>{seg}</td><td>{ini}</td><td>{fim}</td><td>{valor}</td><td>{rev}</td>
                  <td><span className={`status ${cls}`}>{status}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-footer"><span>4 contratos</span></div>
        </div>
      )}

      {activeTab === "projetos" && (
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
              <h2>Projetos Executivos</h2>
              <div className="tools">
                <label className="search"><Search /><input placeholder="Buscar projeto..." /></label>
                <button className="btn-filter"><SlidersHorizontal />Filtros</button>
              </div>
            </div>
            <table className="table">
              <thead>
                <tr><th>Documento</th><th>Tipo</th><th>Revisão</th><th>Data</th><th>Status</th><th>Ações</th></tr>
              </thead>
              <tbody>
                {projetos.map(([doc, tipo, rev, data, status, cls]) => (
                  <tr key={doc}>
                    <td style={{ fontWeight: 500 }}>{doc}</td><td>{tipo}</td><td>{rev}</td><td>{data}</td>
                    <td><span className={`status ${cls}`}>{status}</span></td>
                    <td><MoreVertical /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="table-footer">
              <span>Mostrando 1 a 5 de 348 documentos</span>
              <div className="pages">
                <button className="page-btn"><ChevronLeft /></button>
                <button className="page-btn active">1</button>
                <button className="page-btn">2</button>
                <button className="page-btn"><ChevronRight /></button>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === "notas" && (
        <div className="card table-card">
          <div className="table-head"><h2>Notas Fiscais</h2>
            <div className="tools"><label className="search"><Search /><input placeholder="Buscar NF..." /></label></div>
          </div>
          <table className="table">
            <thead><tr><th>Nº NF</th><th>Fornecedor</th><th>Valor</th><th>Data Emissão</th><th>Competência</th><th>Status</th><th>Ações</th></tr></thead>
            <tbody>
              {notas.map(([nf, forn, valor, data, comp, status, cls]) => (
                <tr key={nf}>
                  <td style={{ fontFamily: "monospace" }}>{nf}</td>
                  <td>{forn}</td><td>{valor}</td><td>{data}</td><td>{comp}</td>
                  <td><span className={`status ${cls}`}>{status}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "asbuilt" && (
        <div className="card table-card">
          <div className="table-head"><h2>As Built</h2>
            <div className="tools"><label className="search"><Search /><input placeholder="Buscar..." /></label></div>
          </div>
          <table className="table">
            <thead><tr><th>Cód.</th><th>Projeto</th><th>Obra</th><th>Tipo</th><th>Revisão</th><th>Data Entrega</th><th>Status</th><th>Ações</th></tr></thead>
            <tbody>
              {asbuilt.map(([cod, proj, obra, tipo, rev, data, cls, label]) => (
                <tr key={cod}>
                  <td style={{ fontFamily: "monospace" }}>{cod}</td>
                  <td>{proj}</td><td>{obra}</td><td>{tipo}</td><td>{rev}</td><td>{data}</td>
                  <td><span className={`status ${cls}`}>{label}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "fotos" && (
        <div className="card table-card">
          <div className="table-head"><h2>Registros Fotográficos</h2>
            <div className="tools"><label className="search"><Search /><input placeholder="Buscar obra..." /></label></div>
          </div>
          <table className="table">
            <thead><tr><th>Projeto</th><th>Obra</th><th>Frente</th><th>Data</th><th>Qtd. Fotos</th><th>Ações</th></tr></thead>
            <tbody>
              {fotos.map(([proj, obra, frente, data, qtd, cls]) => (
                <tr key={obra+frente}>
                  <td>{proj}</td><td>{obra}</td><td>{frente}</td><td>{data}</td>
                  <td><span style={{ color: "#0876ff", fontWeight: 700 }}>{qtd}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "laudos" && (
        <div className="card table-card">
          <div className="table-head"><h2>Laudos Técnicos</h2>
            <div className="tools"><label className="search"><Search /><input placeholder="Buscar laudo..." /></label></div>
          </div>
          <table className="table">
            <thead><tr><th>Laudo</th><th>Tipo</th><th>Revisão</th><th>Data</th><th>Status</th><th>Ações</th></tr></thead>
            <tbody>
              {laudos.map(([doc, tipo, rev, data, status, cls]) => (
                <tr key={doc}>
                  <td style={{ fontWeight: 500 }}>{doc}</td><td>{tipo}</td><td>{rev}</td><td>{data}</td>
                  <td><span className={`status ${cls}`}>{status}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "regulatorios" && (
        <div className="card table-card">
          <div className="table-head"><h2>Arquivos Regulatórios</h2>
            <div className="tools"><label className="search"><Search /><input placeholder="Buscar arquivo..." /></label></div>
          </div>
          <table className="table">
            <thead><tr><th>Documento</th><th>Tipo</th><th>Projeto</th><th>Vigência</th><th>Status</th><th>Ações</th></tr></thead>
            <tbody>
              {regulatorios.map(([doc, tipo, proj, vigencia, status, cls]) => (
                <tr key={doc}>
                  <td style={{ fontWeight: 500 }}>{doc}</td><td>{tipo}</td><td>{proj}</td><td>{vigencia}</td>
                  <td><span className={`status ${cls}`}>{status}</span></td>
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
