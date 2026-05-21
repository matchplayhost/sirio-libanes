import React from "react";
import {
  LayoutDashboard, Folder, Construction, DollarSign, AlertTriangle,
  TrendingUp, ArrowUpRight,
} from "lucide-react";
import AppLayout from "../components/AppLayout.jsx";

const kpis = [
  [Folder,        "blue-bg",   "Projetos Ativos",    "24",     "6 em fase de obras"],
  [Construction,  "green-bg",  "Obras em Andamento", "18",     "+2 este mês"],
  [DollarSign,    "purple-bg", "CAPEX 2026",         "R$312M", "68% comprometido"],
  [AlertTriangle, "red-bg",    "Alertas Críticos",   "7",      "Requerem ação imediata"],
  [TrendingUp,    "yellow-bg", "Avanço Médio",       "61%",    "+4 p.p. no mês"],
];

const alerts = [
  { tipo: "Prazo",       proj: "Subestação Elétrica B",       msg: "Atraso de 45 dias identificado",       cls: "late" },
  { tipo: "Regulatório", proj: "Reforma CTI Adulto",          msg: "Alvará vencido – Prefeitura SP",        cls: "late" },
  { tipo: "Financeiro",  proj: "Ampliação Ultrassom",         msg: "Orçamento 8% acima do MB",             cls: "warn" },
  { tipo: "Qualidade",   proj: "Hospital Itaim – Torre Norte",msg: "3 não-conformidades abertas",          cls: "warn" },
  { tipo: "Segurança",   proj: "Centro de Diagnósticos",      msg: "Inspeção NR-35 pendente",              cls: "warn" },
];

const activity = [
  ["14/05/2026 09:15", "Ana Souza",    "Atualizou o cronograma de PRJ-001",           "ok"],
  ["14/05/2026 08:42", "Marcos Costa", "Aprovou medição #07 – Construtora Delta",     "ok"],
  ["13/05/2026 17:30", "Bruno Lima",   "Registrou ocorrência em PRJ-003",             "late"],
  ["13/05/2026 15:00", "Carla Mendes", "Upload de laudo elétrico – Subestação B",     "ok"],
  ["13/05/2026 11:20", "Diego Rocha",  "Alertou desvio de avanço físico em PRJ-002",  "warn"],
];

export default function DashboardPage() {
  return (
    <AppLayout subtitle="Visão consolidada de todos os projetos e obras.">
      <div className="page-head">
        <div className="title">
          <span className="title-icon"><LayoutDashboard /></span>
          <h1>Dashboard</h1>
        </div>
        <div style={{ fontSize: 13, color: "var(--muted)" }}>Atualizado em 14/05/2026 · 09:20</div>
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

      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card panel">
          <div className="panel-head"><h2>Alertas Ativos</h2><a className="link" href="#">Ver todos</a></div>
          {alerts.map(({ tipo, proj, msg, cls }, i) => (
            <div
              key={i}
              style={{
                display: "flex", gap: 12, alignItems: "flex-start",
                padding: "12px 0",
                borderBottom: i < alerts.length - 1 ? "1px solid var(--line)" : "none",
              }}
            >
              <span className={`status ${cls}`} style={{ marginTop: 2, whiteSpace: "nowrap" }}>{tipo}</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{proj}</div>
                <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 3 }}>{msg}</div>
              </div>
              <ArrowUpRight size={16} style={{ marginLeft: "auto", color: "#0876ff", flexShrink: 0, marginTop: 2 }} />
            </div>
          ))}
        </div>

        <div className="card panel">
          <div className="panel-head"><h2>Status dos Projetos</h2></div>
          <div className="donut-wrap">
            <div className="donut" />
            <div className="legend">
              <div className="legend-row">
                <span className="dot" style={{ background: "var(--green)" }} />
                <span>No prazo</span><b>12</b>
              </div>
              <div className="legend-row">
                <span className="dot" style={{ background: "var(--yellow)" }} />
                <span>Atenção</span><b>7</b>
              </div>
              <div className="legend-row">
                <span className="dot" style={{ background: "var(--red)" }} />
                <span>Atrasado</span><b>5</b>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card table-card">
        <div className="table-head">
          <h2>Atividade Recente</h2>
          <a className="link" href="#">Ver histórico</a>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Data / Hora</th><th>Usuário</th><th>Ação</th><th>Status</th>
            </tr>
          </thead>
          <tbody>
            {activity.map(([dt, user, acao, cls], i) => (
              <tr key={i}>
                <td style={{ color: "var(--muted)", fontSize: 13 }}>{dt}</td>
                <td style={{ fontWeight: 600 }}>{user}</td>
                <td>{acao}</td>
                <td>
                  <span className={`status ${cls}`}>
                    {cls === "ok" ? "Concluído" : cls === "warn" ? "Atenção" : "Crítico"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
