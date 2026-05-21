import React, { useState } from "react";
import {
  Users, Plus, Building2, Truck, Package, UserCheck, Tag, Layers,
  Search, SlidersHorizontal, MoreVertical, ChevronLeft, ChevronRight,
} from "lucide-react";
import AppLayout from "../components/AppLayout.jsx";

const TABS = [
  { id: "unidades",     label: "Unidades" },
  { id: "centros",      label: "Centros de Custo" },
  { id: "fornecedores", label: "Fornecedores" },
  { id: "capex",        label: "Categorias CAPEX" },
  { id: "usuarios",     label: "Usuários" },
  { id: "disciplinas",  label: "Disciplinas" },
];

const unidades = [
  ["UN-001","Hospital Itaim",        "São Paulo – SP","Hospitalar",  "Ativo","ok"],
  ["UN-002","Unidade Paulista",       "São Paulo – SP","Hospitalar",  "Ativo","ok"],
  ["UN-003","Centro de Diagnósticos", "São Paulo – SP","Diagnóstico", "Ativo","ok"],
  ["UN-004","Bela Vista",            "São Paulo – SP","Hospitalar",  "Ativo","ok"],
  ["UN-005","Sumaré",                "São Paulo – SP","Ambulatorial","Inativo","late"],
];

const centros = [
  ["CC-ITAIM-01","Hospital Itaim",        "1.001","R$98,0M", "Ativo","ok"],
  ["CC-PAUL-01", "Unidade Paulista",       "1.002","R$62,0M", "Ativo","ok"],
  ["CC-DIAG-01", "Centro Diagnósticos",    "1.003","R$45,0M", "Ativo","ok"],
  ["CC-BELA-01", "Bela Vista",            "1.004","R$28,5M", "Ativo","ok"],
  ["CC-SUMA-01", "Sumaré",               "1.005","R$0,0M",  "Inativo","late"],
];

const fornecedores = [
  ["Construtora Delta S.A.",       "Obras Civis",  "12.345.678/0001-90","Ativo","ok"],
  ["Elétrica Omega Ltda.",         "Instalações",  "23.456.789/0001-01","Ativo","ok"],
  ["Fornecedora Beta Materiais",   "Insumos",      "34.567.890/0001-12","Ativo","ok"],
  ["Consultoria Gamma Engenharia", "Consultoria",  "45.678.901/0001-23","Pendente","warn"],
  ["Transportes Alpha Ltda.",      "Logística",    "56.789.012/0001-34","Inativo","late"],
];

const capex = [
  ["CAP-01","Equipamento",    "Aquisição de equipamentos médicos e hospitalares","Ativo","ok"],
  ["CAP-02","Obra Civil",     "Obras de construção, reforma e ampliação",        "Ativo","ok"],
  ["CAP-03","Infraestrutura", "Infraestrutura predial e de utilidades",          "Ativo","ok"],
  ["CAP-04","TI",             "Tecnologia da informação e sistemas",             "Ativo","ok"],
  ["CAP-05","Mobiliário",     "Mobiliário hospitalar e de apoio",                "Inativo","late"],
];

const usuarios = [
  ["Ana Souza",    "ana.souza@hsl.org.br",    "Administrador",    "14/05/2026","Ativo",  "ok"],
  ["Marcos Costa", "marcos.costa@hsl.org.br", "Gerente de Proj.", "14/05/2026","Ativo",  "ok"],
  ["Bruno Lima",   "bruno.lima@hsl.org.br",   "Analista",        "13/05/2026","Ativo",  "ok"],
  ["Carla Mendes", "carla.mendes@hsl.org.br", "Analista",        "12/05/2026","Ativo",  "ok"],
  ["Diego Rocha",  "diego.rocha@hsl.org.br",  "Visualizador",    "10/05/2026","Inativo","late"],
];

const disciplinas = [
  ["DIS-01","Engenharia Civil",     "Estrutura, fundações e obras civis",       "Ativo","ok"],
  ["DIS-02","Elétrica",            "Instalações elétricas e SPDA",             "Ativo","ok"],
  ["DIS-03","Hidrossanitário",     "Instalações hidráulicas e sanitárias",     "Ativo","ok"],
  ["DIS-04","AVAC",               "Climatização e ventilação",                "Ativo","ok"],
  ["DIS-05","Arquitetura",         "Projetos arquitetônicos e interiores",     "Ativo","ok"],
  ["DIS-06","Medicina Preventiva", "Saúde e segurança do trabalho",           "Ativo","ok"],
];

export default function CadastrosPage() {
  const [activeTab, setActiveTab] = useState("unidades");

  return (
    <AppLayout subtitle="Gerencie unidades, centros de custo, fornecedores e usuários.">
      <div className="page-head">
        <div className="title">
          <span className="title-icon"><Users /></span>
          <h1>Cadastros</h1>
        </div>
        <button className="btn-primary"><Plus />Novo Cadastro</button>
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

      {activeTab === "unidades" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Unidades Hospitalares</h2>
            <div className="tools">
              <label className="search"><Search /><input placeholder="Buscar unidade..." /></label>
              <button className="btn-filter"><SlidersHorizontal />Filtros</button>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr><th>Cód.</th><th>Unidade</th><th>Localização</th><th>Tipo</th><th>Status</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {unidades.map(([cod, nome, loc, tipo, status, cls]) => (
                <tr key={cod}>
                  <td style={{ fontFamily: "monospace" }}>{cod}</td>
                  <td style={{ fontWeight: 600 }}>{nome}</td>
                  <td>{loc}</td><td>{tipo}</td>
                  <td><span className={`status ${cls}`}>{status}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-footer"><span>5 unidades cadastradas</span></div>
        </div>
      )}

      {activeTab === "centros" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Centros de Custo</h2>
            <div className="tools">
              <label className="search"><Search /><input placeholder="Buscar centro..." /></label>
              <button className="btn-filter"><SlidersHorizontal />Filtros</button>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr><th>Cód. CC</th><th>Unidade</th><th>Cód. Conta</th><th>Orçamento</th><th>Status</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {centros.map(([cod, unid, conta, orc, status, cls]) => (
                <tr key={cod}>
                  <td style={{ fontFamily: "monospace" }}>{cod}</td>
                  <td>{unid}</td>
                  <td style={{ fontFamily: "monospace" }}>{conta}</td>
                  <td>{orc}</td>
                  <td><span className={`status ${cls}`}>{status}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-footer"><span>5 centros de custo</span></div>
        </div>
      )}

      {activeTab === "fornecedores" && (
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
              <tr><th>Razão Social</th><th>Segmento</th><th>CNPJ</th><th>Status</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {fornecedores.map(([nome, seg, cnpj, status, cls]) => (
                <tr key={nome}>
                  <td style={{ fontWeight: 600 }}>{nome}</td>
                  <td>{seg}</td>
                  <td style={{ fontFamily: "monospace", fontSize: 13 }}>{cnpj}</td>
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
              <button className="page-btn"><ChevronRight /></button>
            </div>
          </div>
        </div>
      )}

      {activeTab === "capex" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Categorias CAPEX</h2>
            <div className="tools">
              <label className="search"><Search /><input placeholder="Buscar categoria..." /></label>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr><th>Cód.</th><th>Categoria</th><th>Descrição</th><th>Status</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {capex.map(([cod, cat, desc, status, cls]) => (
                <tr key={cod}>
                  <td style={{ fontFamily: "monospace" }}>{cod}</td>
                  <td style={{ fontWeight: 600 }}>{cat}</td>
                  <td style={{ color: "var(--muted)" }}>{desc}</td>
                  <td><span className={`status ${cls}`}>{status}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-footer"><span>5 categorias CAPEX</span></div>
        </div>
      )}

      {activeTab === "usuarios" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Usuários do Sistema</h2>
            <div className="tools">
              <label className="search"><Search /><input placeholder="Buscar usuário..." /></label>
              <button className="btn-filter"><SlidersHorizontal />Filtros</button>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr><th>Nome</th><th>E-mail</th><th>Perfil</th><th>Último Acesso</th><th>Status</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {usuarios.map(([nome, email, perfil, acesso, status, cls]) => (
                <tr key={nome}>
                  <td style={{ fontWeight: 600 }}>{nome}</td>
                  <td>{email}</td><td>{perfil}</td><td>{acesso}</td>
                  <td><span className={`status ${cls}`}>{status}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-footer"><span>5 usuários cadastrados</span></div>
        </div>
      )}

      {activeTab === "disciplinas" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Disciplinas de Engenharia</h2>
            <div className="tools">
              <label className="search"><Search /><input placeholder="Buscar disciplina..." /></label>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr><th>Cód.</th><th>Disciplina</th><th>Descrição</th><th>Status</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {disciplinas.map(([cod, disc, desc, status, cls]) => (
                <tr key={cod}>
                  <td style={{ fontFamily: "monospace" }}>{cod}</td>
                  <td style={{ fontWeight: 600 }}>{disc}</td>
                  <td style={{ color: "var(--muted)" }}>{desc}</td>
                  <td><span className={`status ${cls}`}>{status}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-footer"><span>6 disciplinas</span></div>
        </div>
      )}
    </AppLayout>
  );
}
