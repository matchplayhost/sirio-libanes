import React, { useState } from "react";
import {
  Truck, Plus, Search, SlidersHorizontal, MoreVertical,
  ChevronLeft, ChevronRight, Download,
} from "lucide-react";
import AppLayout from "../components/AppLayout.jsx";

const TABS = [
  { id: "portal",    label: "Portal Fornecedor" },
  { id: "fotos",     label: "Relatório Fotográfico" },
  { id: "avaliacao", label: "Avaliação Fornecedor" },
  { id: "historico", label: "Histórico de Contratos" },
];

const fornecedores = [
  ["Construtora Delta S.A.",       "Obras Civis",  "12.345.678/0001-90", "18", "R$124,2M", "4.7", "Ativo",    "ok"],
  ["Elétrica Omega Ltda.",         "Instalações",  "23.456.789/0001-01", "9",  "R$38,5M",  "4.5", "Ativo",    "ok"],
  ["Fornecedora Beta Materiais",   "Insumos",      "34.567.890/0001-12", "24", "R$12,8M",  "4.2", "Ativo",    "ok"],
  ["Consultoria Gamma Engenharia", "Consultoria",  "45.678.901/0001-23", "6",  "R$7,3M",   "3.8", "Pendente", "warn"],
  ["Transportes Alpha Ltda.",      "Logística",    "56.789.012/0001-34", "3",  "R$2,1M",   "3.2", "Inativo",  "late"],
];

const fotos = [
  ["PRJ-001", "Hospital Itaim – Torre Norte", "Estrutura",   "10/05/2026", "48 fotos"],
  ["PRJ-001", "Hospital Itaim – Torre Norte", "Acabamento",  "08/05/2026", "32 fotos"],
  ["PRJ-002", "Reforma CTI Adulto",           "Alvenaria",   "07/05/2026", "21 fotos"],
  ["PRJ-003", "Subestação Elétrica B",        "Instalações", "06/05/2026", "15 fotos"],
];

const avaliacoes = [
  ["Construtora Delta S.A.",       "Obras Civis", "4.8", "4.6", "4.7", "4.7", "Excelente"],
  ["Elétrica Omega Ltda.",         "Instalações", "4.4", "4.6", "4.5", "4.5", "Ótimo"],
  ["Fornecedora Beta Materiais",   "Insumos",     "4.3", "4.0", "4.2", "4.2", "Bom"],
  ["Consultoria Gamma Engenharia", "Consultoria", "3.7", "3.9", "3.8", "3.8", "Regular"],
];

const contratos = [
  ["CT-001", "Construtora Delta S.A.",       "Obras Civis", "01/01/2025", "31/12/2026", "R$45,2M", "Ativo",    "ok"],
  ["CT-002", "Elétrica Omega Ltda.",         "Instalações", "01/03/2025", "30/06/2026", "R$12,8M", "Ativo",    "ok"],
  ["CT-003", "Fornecedora Beta Materiais",   "Insumos",     "01/02/2025", "31/01/2026", "R$3,4M",  "A vencer", "warn"],
  ["CT-004", "Consultoria Gamma Engenharia", "Consultoria", "01/04/2024", "31/03/2025", "R$1,9M",  "Encerrado","late"],
];

export default function FornecedoresPage() {
  const [activeTab, setActiveTab] = useState("portal");

  return (
    <AppLayout subtitle="Gestão integrada de fornecedores e contratos.">
      <div className="page-head">
        <div className="title">
          <span className="title-icon"><Truck /></span>
          <h1>Fornecedores</h1>
        </div>
        <button className="btn-primary"><Plus />Novo Fornecedor</button>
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

      {activeTab === "portal" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Fornecedores Cadastrados</h2>
            <div className="tools">
              <label className="search"><Search /><input placeholder="Buscar fornecedor..." /></label>
              <button className="btn-filter"><SlidersHorizontal />Filtros</button>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Razão Social</th><th>Segmento</th><th>CNPJ</th>
                <th>Contratos</th><th>Volume Total</th><th>Avaliação</th><th>Status</th><th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {fornecedores.map(([nome, seg, cnpj, qtd, volume, nota, status, cls]) => (
                <tr key={nome}>
                  <td style={{ fontWeight: 600 }}>{nome}</td>
                  <td>{seg}</td>
                  <td style={{ fontFamily: "monospace", fontSize: 13 }}>{cnpj}</td>
                  <td>{qtd} contratos</td>
                  <td>{volume}</td>
                  <td><span style={{ color: "#f0a400", fontWeight: 700 }}>★ {nota}</span></td>
                  <td><span className={`status ${cls}`}>{status}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-footer">
            <span>Mostrando 1 a 5 de 84 fornecedores</span>
            <div className="pages">
              <button className="page-btn"><ChevronLeft /></button>
              <button className="page-btn active">1</button>
              <button className="page-btn">2</button>
              <button className="page-btn">3</button>
              <button className="page-btn"><ChevronRight /></button>
            </div>
          </div>
        </div>
      )}

      {activeTab === "fotos" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Relatório Fotográfico</h2>
            <div className="tools">
              <label className="search"><Search /><input placeholder="Buscar obra..." /></label>
              <button className="btn-filter"><SlidersHorizontal />Filtros</button>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Nº Projeto</th><th>Obra</th><th>Frente</th>
                <th>Data do Registro</th><th>Qtd. Fotos</th><th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {fotos.map(([num, obra, frente, data, qtd], i) => (
                <tr key={i}>
                  <td>{num}</td><td>{obra}</td><td>{frente}</td><td>{data}</td>
                  <td><span style={{ color: "#0876ff", fontWeight: 700 }}>{qtd}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-footer"><span>4 relatórios fotográficos</span></div>
        </div>
      )}

      {activeTab === "avaliacao" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Avaliação de Fornecedores</h2>
            <div className="tools">
              <button className="btn-filter"><SlidersHorizontal />Filtros</button>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Fornecedor</th><th>Segmento</th><th>Qualidade</th>
                <th>Prazo</th><th>Atendimento</th><th>Média Geral</th><th>Conceito</th>
              </tr>
            </thead>
            <tbody>
              {avaliacoes.map(([nome, seg, q, p, a, med, conc]) => (
                <tr key={nome}>
                  <td style={{ fontWeight: 600 }}>{nome}</td>
                  <td>{seg}</td>
                  <td>★ {q}</td><td>★ {p}</td><td>★ {a}</td>
                  <td><b style={{ color: "#0876ff" }}>★ {med}</b></td>
                  <td>{conc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "historico" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Histórico de Contratos</h2>
            <div className="tools">
              <label className="search"><Search /><input placeholder="Buscar contrato..." /></label>
              <button className="btn-filter"><Download size={16} />Exportar</button>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Nº Contrato</th><th>Fornecedor</th><th>Segmento</th>
                <th>Início</th><th>Término</th><th>Valor</th><th>Status</th><th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {contratos.map(([ct, nome, seg, ini, fim, valor, status, cls]) => (
                <tr key={ct}>
                  <td style={{ fontFamily: "monospace" }}>{ct}</td>
                  <td>{nome}</td><td>{seg}</td><td>{ini}</td><td>{fim}</td><td>{valor}</td>
                  <td><span className={`status ${cls}`}>{status}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-footer"><span>4 contratos no histórico</span></div>
        </div>
      )}
    </AppLayout>
  );
}
