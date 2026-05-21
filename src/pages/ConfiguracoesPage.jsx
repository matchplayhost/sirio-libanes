import React, { useState } from "react";
import {
  Settings, Bell, Shield, User, Globe, Plug, Sliders,
} from "lucide-react";
import AppLayout from "../components/AppLayout.jsx";

const TABS = [
  { id: "perfil",        label: "Perfil" },
  { id: "notificacoes",  label: "Notificações" },
  { id: "integracoes",   label: "Integrações" },
  { id: "preferencias",  label: "Preferências" },
];

const perfil = [
  { label: "Nome completo",  value: "Marcos Costa" },
  { label: "E-mail",         value: "marcos.costa@hsl.org.br" },
  { label: "Cargo",          value: "Gerente de Projetos" },
  { label: "Departamento",   value: "Engenharia e Projetos" },
  { label: "Telefone",       value: "(11) 99999-0000" },
  { label: "Ramal",          value: "2345" },
];

const seguranca = [
  { label: "Autenticação de dois fatores", value: "Ativado" },
  { label: "Sessão ativa",                 value: "8 horas" },
  { label: "Último acesso",                value: "14/05/2026 – 08:42" },
  { label: "IP registrado",                value: "186.215.xxx.xxx" },
];

const notifs = [
  { label: "Alertas de prazo",        value: "Ativado",   cls: "ok" },
  { label: "Relatórios semanais",     value: "Ativado",   cls: "ok" },
  { label: "Ocorrências críticas",    value: "Ativado",   cls: "ok" },
  { label: "Atualizações do sistema", value: "Desativado",cls: "late" },
  { label: "Novos documentos",        value: "Ativado",   cls: "ok" },
  { label: "Vencimento de alvarás",   value: "Ativado",   cls: "ok" },
];

const integracoes = [
  { nome: "GLPI",        desc: "Sistema de abertura de chamados",    status: "Conectado",     cls: "ok" },
  { nome: "SAP ERP",     desc: "Integração financeira e CAPEX",      status: "Conectado",     cls: "ok" },
  { nome: "Protheus",    desc: "Sistema contábil e fiscal",          status: "Em configuração",cls: "warn" },
  { nome: "Power BI",    desc: "Dashboards executivos",             status: "Conectado",     cls: "ok" },
  { nome: "SharePoint",  desc: "Repositório de documentos",          status: "Desconectado",  cls: "late" },
  { nome: "BIM 360",     desc: "Gestão de projetos BIM",            status: "Em configuração",cls: "warn" },
];

const preferencias = [
  { label: "Fuso horário",    value: "América/São_Paulo (UTC-3)" },
  { label: "Idioma",          value: "Português (Brasil)" },
  { label: "Moeda",           value: "BRL (R$)" },
  { label: "Formato de data", value: "DD/MM/AAAA" },
  { label: "Tema",            value: "Claro (padrão)" },
  { label: "Itens por página",value: "20" },
];

export default function ConfiguracoesPage() {
  const [activeTab, setActiveTab] = useState("perfil");

  return (
    <AppLayout subtitle="Gerencie preferências, notificações e segurança da conta.">
      <div className="page-head">
        <div className="title">
          <span className="title-icon"><Settings /></span>
          <h1>Configurações</h1>
        </div>
        <button className="btn-primary">Salvar Alterações</button>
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

      {activeTab === "perfil" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <div className="card panel">
            <div className="panel-head">
              <h2 style={{ display: "flex", alignItems: "center", gap: 8 }}><User size={18} /> Dados Pessoais</h2>
              <a className="link" href="#">Editar</a>
            </div>
            <table className="table" style={{ marginTop: 8 }}>
              <tbody>
                {perfil.map(({ label, value }) => (
                  <tr key={label}>
                    <td style={{ color: "var(--muted)", width: "50%" }}>{label}</td>
                    <td style={{ fontWeight: 500 }}>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="card panel">
            <div className="panel-head">
              <h2 style={{ display: "flex", alignItems: "center", gap: 8 }}><Shield size={18} /> Segurança</h2>
              <a className="link" href="#">Editar</a>
            </div>
            <table className="table" style={{ marginTop: 8 }}>
              <tbody>
                {seguranca.map(({ label, value }) => (
                  <tr key={label}>
                    <td style={{ color: "var(--muted)", width: "50%" }}>{label}</td>
                    <td style={{ fontWeight: 500 }}>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "notificacoes" && (
        <div className="card panel">
          <div className="panel-head">
            <h2 style={{ display: "flex", alignItems: "center", gap: 8 }}><Bell size={18} /> Preferências de Notificação</h2>
          </div>
          <table className="table" style={{ marginTop: 8 }}>
            <thead>
              <tr><th>Tipo de Notificação</th><th>Estado</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {notifs.map(({ label, value, cls }) => (
                <tr key={label}>
                  <td style={{ fontWeight: 500 }}>{label}</td>
                  <td><span className={`status ${cls}`}>{value}</span></td>
                  <td><a className="link" href="#">Alterar</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "integracoes" && (
        <div className="card panel">
          <div className="panel-head">
            <h2 style={{ display: "flex", alignItems: "center", gap: 8 }}><Plug size={18} /> Integrações de Sistemas</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginTop: 8 }}>
            {integracoes.map(({ nome, desc, status, cls }) => (
              <div key={nome} style={{ border: "1px solid var(--line)", borderRadius: 8, padding: 18 }}>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{nome}</div>
                <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 12 }}>{desc}</div>
                <span className={`status ${cls}`}>{status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "preferencias" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <div className="card panel">
            <div className="panel-head">
              <h2 style={{ display: "flex", alignItems: "center", gap: 8 }}><Globe size={18} /> Preferências Regionais</h2>
              <a className="link" href="#">Editar</a>
            </div>
            <table className="table" style={{ marginTop: 8 }}>
              <tbody>
                {preferencias.map(({ label, value }) => (
                  <tr key={label}>
                    <td style={{ color: "var(--muted)", width: "50%" }}>{label}</td>
                    <td style={{ fontWeight: 500 }}>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="card panel">
            <div className="panel-head">
              <h2 style={{ display: "flex", alignItems: "center", gap: 8 }}><Sliders size={18} /> Configurações de Interface</h2>
              <a className="link" href="#">Editar</a>
            </div>
            <div style={{ marginTop: 16, display: "grid", gap: 14 }}>
              {[
                ["Sidebar compacta","Desativado"],
                ["Animações","Ativado"],
                ["Mostrar tooltips","Ativado"],
                ["Confirmação antes de excluir","Ativado"],
              ].map(([label, value]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 14, borderBottom: "1px solid var(--line)" }}>
                  <span style={{ fontWeight: 500 }}>{label}</span>
                  <span className={`status ${value === "Ativado" ? "ok" : "late"}`}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
