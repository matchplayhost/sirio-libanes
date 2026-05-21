import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage          from "./pages/LoginPage.jsx";
import DashboardPage      from "./pages/DashboardPage.jsx";
import PlanejamentoPage   from "./pages/PlanejamentoPage.jsx";
import ProjetosPage       from "./pages/ProjetosPage.jsx";
import ObrasPage          from "./pages/ObrasPage.jsx";
import FinanceiroPage     from "./pages/FinanceiroPage.jsx";
import RegulatoriosPage   from "./pages/RegulatoriosPage.jsx";
import DocumentosPage     from "./pages/DocumentosPage.jsx";
import FornecedoresPage   from "./pages/FornecedoresPage.jsx";
import IndicadoresPage    from "./pages/IndicadoresPage.jsx";
import CadastrosPage      from "./pages/CadastrosPage.jsx";
import AdministracaoPage  from "./pages/AdministracaoPage.jsx";
import ConfiguracoesPage  from "./pages/ConfiguracoesPage.jsx";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"               element={<Navigate to="/planejamento" replace />} />
        <Route path="/dashboard"      element={<DashboardPage />} />
        <Route path="/planejamento"   element={<PlanejamentoPage />} />
        <Route path="/projetos"       element={<ProjetosPage />} />
        <Route path="/obras"          element={<ObrasPage />} />
        <Route path="/financeiro"     element={<FinanceiroPage />} />
        <Route path="/regulatorios"   element={<RegulatoriosPage />} />
        <Route path="/documentos"     element={<DocumentosPage />} />
        <Route path="/fornecedores"   element={<FornecedoresPage />} />
        <Route path="/indicadores"    element={<IndicadoresPage />} />
        <Route path="/cadastros"      element={<CadastrosPage />} />
        <Route path="/administracao"  element={<AdministracaoPage />} />
        <Route path="/configuracoes"  element={<ConfiguracoesPage />} />
      </Routes>
    </BrowserRouter>
  );
}
