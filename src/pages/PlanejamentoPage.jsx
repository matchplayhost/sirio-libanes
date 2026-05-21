import React, { useState } from "react";
import { CalendarDays, Plus } from "lucide-react";
import AppLayout from "../components/AppLayout.jsx";
import VisaoGeralTab      from "../components/planejamento/VisaoGeralTab.jsx";
import NovoProjetoTab from "../components/planejamento/NovoProjetoTab.jsx";
import ControleProjetosTab from "../components/planejamento/ControleProjetosTab.jsx";
import CronogramaMacroTab from "../components/planejamento/CronogramaMacroTab.jsx";
import RecursosTab        from "../components/planejamento/RecursosTab.jsx";
import MarcosTab          from "../components/planejamento/MarcosTab.jsx";

const TABS = [
  { id: "visao-geral",        label: "Visão Geral" },
  { id: "novo-projeto",      label: "Novo Projeto" },
  { id: "controle-projetos", label: "Controle de Projetos" },
  { id: "cronograma-macro",  label: "Cronograma Macro" },
  { id: "recursos",         label: "Recursos" },
  { id: "marcos",           label: "Marcos" },
];

export default function PlanejamentoPage() {
  const [activeTab, setActiveTab] = useState("novo-projeto");

  return (
    <AppLayout subtitle="Gerencie o planejamento das obras e projetos.">
      <div className="page-head">
        <div className="title">
          <span className="title-icon"><CalendarDays /></span>
          <h1>Planejamento</h1>
        </div>
        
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

      {activeTab === "visao-geral"        && <VisaoGeralTab />}
      {activeTab === "novo-projeto"      && <NovoProjetoTab />}
      {activeTab === "controle-projetos" && <ControleProjetosTab />}
      {activeTab === "cronograma-macro"  && <CronogramaMacroTab />}
      {activeTab === "recursos"         && <RecursosTab />}
      {activeTab === "marcos"           && <MarcosTab />}
    </AppLayout>
  );
}
