import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Bell, HelpCircle, Building2, Folder, Construction,
  DollarSign, ClipboardList, FileText, Truck, BarChart3, Users,
  Settings, ShieldCheck, ChevronDown, LogOut,
} from "lucide-react";
import "../styles/dashboard.css";

const navItems = [
  [Building2,       "Planejamento", "/planejamento"],
  [Folder,          "Projetos",     "/projetos"],
  [Construction,    "Obras",        "/obras"],
  [DollarSign,      "Financeiro",   "/financeiro"],
  [ClipboardList,   "Regulatórios", "/regulatorios"],
  [FileText,        "Documentos",   "/documentos"],
  [Truck,           "Fornecedores", "/fornecedores"],
  [BarChart3,       "Indicadores",  "/indicadores"],
  [Users,           "Cadastros",    "/cadastros"],
  [ShieldCheck,     "Administração","/administracao"],
  [Settings,        "Configurações","/configuracoes"],
];

export default function AppLayout({ children, subtitle }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <img src="/assets/logo-sirio-white-full.png" alt="Sírio-Libanês" />
        </div>
        <nav className="nav">
          {navItems.map(([Icon, label, path]) => (
            <a
              key={label}
              className={`nav-item ${location.pathname === path ? "active" : ""}`}
              href="#"
              onClick={(e) => { e.preventDefault(); navigate(path); }}
            >
              <Icon /><span>{label}</span>
            </a>
          ))}
        </nav>
        <div className="spacer" />
        <div className="user-box">
          <div className="avatar">MC</div>
          <div>
            <div className="user-name">Marcos Costa</div>
            <div className="user-role">Gerente de Projetos</div>
          </div>
          <ChevronDown style={{ marginLeft: "auto", width: 18 }} />
        </div>
        <a className="logout" href="#" onClick={(e) => e.preventDefault()}>
          <LogOut /> Sair
        </a>
      </aside>
      <main className="main">
        <header className="topbar">
          <div className="hello">
            <strong>Olá, Marcos</strong>
            <span>{subtitle}</span>
          </div>
          <div className="top-actions">
            <span className="bell"><Bell /><b className="badge">3</b></span>
            <HelpCircle />
          </div>
        </header>
        <section className="content">
          {children}
        </section>
      </main>
    </div>
  );
}
