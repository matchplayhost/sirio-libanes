import React, { useState } from "react";
import {
  ShieldCheck, Plus, Users, Key, Lock, Activity, FileText, Settings2,
  Search, SlidersHorizontal, MoreVertical, ChevronLeft, ChevronRight,
} from "lucide-react";
import AppLayout from "../components/AppLayout.jsx";

const TABS = [
  { id: "logs",           label: "Logs" },
  { id: "auditoria",      label: "Auditoria" },
  { id: "permissoes",     label: "Permissões" },
  { id: "parametrizacoes",label: "Parametrizações" },
  { id: "sla",            label: "SLA Global" },
];

const kpis = [
  [Users,    "blue-bg",   "Usuários Ativos",  "28",  "+2 este mês"],
  [Key,      "green-bg",  "Perfis de Acesso", "6",   "Administrador, Gerente, Analista…"],
  [Lock,     "purple-bg", "Módulos Ativos",   "12",  "Todos os módulos habilitados"],
  [Activity, "yellow-bg", "Logins Hoje",      "143", "Pico às 09h00"],
];

const logs = [
  ["14/05/2026 09:15","Ana Souza",    "Login",         "Acesso ao sistema","192.168.1.10","ok"],
  ["14/05/2026 09:20","Ana Souza",    "Atualização",   "Cronograma PRJ-001","192.168.1.10","ok"],
  ["14/05/2026 08:42","Marcos Costa", "Aprovação",     "Medição MED-007","192.168.1.15","ok"],
  ["13/05/2026 17:30","Bruno Lima",   "Criação",       "Ocorrência PRJ-003","192.168.1.22","warn"],
  ["13/05/2026 17:35","Bruno Lima",   "Upload",        "Laudo elétrico PDF","192.168.1.22","ok"],
  ["10/05/2026 10:55","Diego Rocha",  "Tentativa login","Senha incorreta",   "192.168.1.30","late"],
];

const auditoria = [
  ["AUD-001","14/05/2026","Marcos Costa","Aprovação de medição","MED-007 – R$4,0M aprovado","ok"],
  ["AUD-002","14/05/2026","Ana Souza",   "Alteração de prazo",  "PRJ-001 – Término reprogramado para 15/07","warn"],
  ["AUD-003","13/05/2026","Bruno Lima",  "Registro de ocorrência","PND-001 – Pendência crítica adicionada","late"],
  ["AUD-004","13/05/2026","Carla Mendes","Upload de documento",  "Laudo Elétrico Rev.00 anexado","ok"],
  ["AUD-005","12/05/2026","Ana Souza",   "Criação de usuário",  "Diego Rocha cadastrado como Visualizador","ok"],
];

const permissoes = [
  ["ADM","Administrador",    "Acesso total a todos os módulos e configurações","28","ok"],
  ["GER","Gerente de Proj.", "Aprovação, edição e visualização de projetos",  "8", "ok"],
  ["ANA","Analista",         "Criação e edição de registros operacionais",    "12","ok"],
  ["OBR","Engenheiro de Obra","Diário, checklist e avanço físico",           "6", "ok"],
  ["VIS","Visualizador",     "Apenas leitura de dados e relatórios",          "3", "ok"],
  ["EXT","Externo",          "Acesso restrito ao portal de fornecedores",     "4", "warn"],
];

const parametrizacoes = [
  ["PAR-001","SLA Padrão – Aprovação de Medição","72 horas","Ativo","ok"],
  ["PAR-002","SLA Padrão – Aprovação Regulatória","30 dias","Ativo","ok"],
  ["PAR-003","Alerta de Vencimento AVCB","30 dias antes","Ativo","ok"],
  ["PAR-004","Percentual de Retenção Padrão","5%","Ativo","ok"],
  ["PAR-005","Nível de Alerta de Avanço","±10% desvio","Ativo","ok"],
  ["PAR-006","Idioma do Sistema","Português (Brasil)","Ativo","ok"],
];

const slaGlobal = [
  ["Aprovação de Medição",         "72h",  "68h", "Cumprido","ok"],
  ["Aprovação Regulatória",        "30d",  "28d", "Cumprido","ok"],
  ["Emissão de Alvará",           "45d",  "62d", "Vencido", "late"],
  ["Liberação de Contrato",        "15d",  "14d", "Cumprido","ok"],
  ["Resposta a Ocorrência Crítica","24h",  "36h", "Vencido", "late"],
  ["Entrega de Laudo Técnico",     "10d",  "9d",  "Cumprido","ok"],
];

export default function AdministracaoPage() {
  const [activeTab, setActiveTab] = useState("logs");

  return (
    <AppLayout subtitle="Gerencie usuários, perfis de acesso e auditoria do sistema.">
      <div className="page-head">
        <div className="title">
          <span className="title-icon"><ShieldCheck /></span>
          <h1>Administração</h1>
        </div>
        <button className="btn-primary"><Plus />Novo Usuário</button>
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

      {activeTab === "logs" && (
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
              <h2>Logs do Sistema</h2>
              <div className="tools">
                <label className="search"><Search /><input placeholder="Buscar log..." /></label>
                <button className="btn-filter"><SlidersHorizontal />Filtros</button>
              </div>
            </div>
            <table className="table">
              <thead>
                <tr><th>Data / Hora</th><th>Usuário</th><th>Ação</th><th>Descrição</th><th>IP</th><th>Status</th></tr>
              </thead>
              <tbody>
                {logs.map(([dt, user, acao, desc, ip, cls]) => (
                  <tr key={dt+acao}>
                    <td style={{ fontSize: 13, color: "var(--muted)" }}>{dt}</td>
                    <td style={{ fontWeight: 600 }}>{user}</td>
                    <td>{acao}</td><td>{desc}</td>
                    <td style={{ fontFamily: "monospace", fontSize: 13 }}>{ip}</td>
                    <td><span className={`status ${cls}`}>{cls === "ok" ? "OK" : cls === "warn" ? "Atenção" : "Bloqueio"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="table-footer">
              <span>Mostrando 1 a 6 de 1.247 registros</span>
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

      {activeTab === "auditoria" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Trilha de Auditoria</h2>
            <div className="tools">
              <label className="search"><Search /><input placeholder="Buscar evento..." /></label>
              <button className="btn-filter"><SlidersHorizontal />Filtros</button>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr><th>Cód.</th><th>Data</th><th>Usuário</th><th>Evento</th><th>Detalhes</th><th>Criticidade</th></tr>
            </thead>
            <tbody>
              {auditoria.map(([cod, data, user, evento, det, cls]) => (
                <tr key={cod}>
                  <td style={{ fontFamily: "monospace" }}>{cod}</td>
                  <td>{data}</td>
                  <td style={{ fontWeight: 600 }}>{user}</td>
                  <td>{evento}</td>
                  <td style={{ fontSize: 13, color: "var(--muted)" }}>{det}</td>
                  <td><span className={`status ${cls}`}>{cls === "ok" ? "Normal" : cls === "warn" ? "Atenção" : "Crítico"}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-footer"><span>5 eventos de auditoria</span></div>
        </div>
      )}

      {activeTab === "permissoes" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Perfis de Permissão</h2>
            <div className="tools">
              <button className="btn-filter"><Plus size={16} />Novo Perfil</button>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr><th>Cód.</th><th>Perfil</th><th>Descrição</th><th>Usuários</th><th>Status</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {permissoes.map(([cod, perfil, desc, qtd, status, cls]) => (
                <tr key={cod}>
                  <td style={{ fontFamily: "monospace" }}>{cod}</td>
                  <td style={{ fontWeight: 700 }}>{perfil}</td>
                  <td style={{ color: "var(--muted)", fontSize: 13 }}>{desc}</td>
                  <td>{qtd} usuários</td>
                  <td><span className={`status ${cls}`}>{status}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "parametrizacoes" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Parametrizações do Sistema</h2>
          </div>
          <table className="table">
            <thead>
              <tr><th>Cód.</th><th>Parâmetro</th><th>Valor</th><th>Status</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {parametrizacoes.map(([cod, param, valor, status, cls]) => (
                <tr key={cod}>
                  <td style={{ fontFamily: "monospace" }}>{cod}</td>
                  <td style={{ fontWeight: 600 }}>{param}</td>
                  <td><b style={{ color: "#0876ff" }}>{valor}</b></td>
                  <td><span className={`status ${cls}`}>{status}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "sla" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>SLA Global</h2>
            <div className="tools">
              <button className="btn-filter"><Settings2 size={16} />Configurar SLAs</button>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr><th>Processo</th><th>SLA Definido</th><th>Tempo Médio Real</th><th>Resultado</th></tr>
            </thead>
            <tbody>
              {slaGlobal.map(([proc, sla, real, resultado, cls]) => (
                <tr key={proc}>
                  <td style={{ fontWeight: 600 }}>{proc}</td>
                  <td>{sla}</td>
                  <td>{real}</td>
                  <td><span className={`status ${cls}`}>{resultado}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-footer"><span>6 processos com SLA definido · 4 cumpridos · 2 vencidos</span></div>
        </div>
      )}
    </AppLayout>
  );
}
