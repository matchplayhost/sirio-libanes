import React, { useMemo, useState } from "react";
import {
  Construction,
  Search,
  SlidersHorizontal,
  MoreVertical,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  FileText,
  Camera,
  ClipboardList,
  BarChart3,
  Download,
  Plus,
} from "lucide-react";
import AppLayout from "../components/AppLayout.jsx";

const TABS = [
  { id: "novos", label: "Novos Projetos" },
  { id: "lista", label: "Lista de Projetos" },
  { id: "cronogramaMacro", label: "Cronograma Macro" },
  { id: "cronogramaObras", label: "Cronograma de Obras" },
  { id: "linhaBase", label: "Linha de Base" },
  { id: "acompanhamento", label: "Acompanhamento Físico-Financeiro" },
  { id: "medicoes", label: "Medições" },
  { id: "relatorio", label: "Relatório Fotográfico" },
];

const RESPONSAVEIS_OBRA = [
  "Renata Alves",
  "Felipe Rocha",
  "Marina Castro",
  "Eduardo Nunes",
];

const novosProjetosBase = [
  {
    num: "PRJ-2025-001",
    projeto: "Ampliação Ultrassom",
    unidade: "Jardins",
    complexidade: "Alta",
    sla: "SLA Padrão",
    responsavel: "Renata Alves",
    pi: "Pendente",
    status: "Aguardando aceite",
    dataCadastro: "10/01/2025",
  },
  {
    num: "PRJ-2025-002",
    projeto: "Reforma CTI Adulto",
    unidade: "Bela Vista",
    complexidade: "Média",
    sla: "SLA Padrão",
    responsavel: "Felipe Rocha",
    pi: "Entregue",
    status: "Aguardando aceite",
    dataCadastro: "15/02/2025",
  },
  {
    num: "PRJ-2025-003",
    projeto: "Adequação Centro Diagnóstico",
    unidade: "Itaim",
    complexidade: "Baixa",
    sla: "SLA Personalizado",
    responsavel: "Marina Castro",
    pi: "Pendente",
    status: "Aguardando aceite",
    dataCadastro: "01/03/2025",
  },
];

const projetosObraBase = [
  {
    num: "PRJ-2024-018",
    projeto: "Retrofit Centro Cirúrgico",
    unidade: "Bela Vista",
    complexidade: "Alta",
    sla: "SLA Padrão",
    responsavel: "Eduardo Nunes",
    pi: "Entregue",
    status: "Em obra",
    dataCadastro: "20/11/2024",
  },
  {
    num: "PRJ-2024-021",
    projeto: "Adequação Ambulatórios",
    unidade: "Jardins",
    complexidade: "Média",
    sla: "SLA Personalizado",
    responsavel: "Renata Alves",
    pi: "Pendente",
    status: "Aguardando PI",
    dataCadastro: "05/12/2024",
  },
];

const macroEtapasObras = {
  "PRJ-2024-018": [
    { etapa: "Mobilização de obra", inicio: "06/01/2025", duracao: "10 dias", fim: "16/01/2025", sla: "SLA Padrão", status: "Concluído" },
    { etapa: "Execução civil", inicio: "16/01/2025", duracao: "65 dias", fim: "22/03/2025", sla: "SLA Padrão", status: "Em andamento" },
    { etapa: "Instalações e comissionamento", inicio: "22/03/2025", duracao: "45 dias", fim: "06/05/2025", sla: "SLA Padrão", status: "Planejado" },
  ],
  "PRJ-2024-021": [
    { etapa: "Liberação de área", inicio: "08/01/2025", duracao: "7 dias", fim: "15/01/2025", sla: "SLA Personalizado", status: "Concluído" },
    { etapa: "Execução de adequações", inicio: "15/01/2025", duracao: "35 dias", fim: "19/02/2025", sla: "SLA Personalizado", status: "Atenção" },
  ],
};

const eapProjetos = {
  "PRJ-2024-018": [
    {
      cod: "1",
      tipo: "summary",
      item: "Itens de civil",
      unidade: "—",
      qtd: "—",
      valor: "R$ 148.930,00",
      inicio: "19/05/2026",
      fim: "20/06/2026",
    },
    {
      cod: "1.1",
      tipo: "activity",
      item: "Pintura de paredes",
      unidade: "m²",
      qtd: "220",
      valor: "R$ 39.998,92",
      inicio: "19/05/2026",
      fim: "26/05/2026",
    },
    {
      cod: "1.2",
      tipo: "activity",
      item: "Demolição controlada",
      unidade: "m²",
      qtd: "80",
      valor: "R$ 28.450,00",
      inicio: "27/05/2026",
      fim: "31/05/2026",
    },
    {
      cod: "2",
      tipo: "summary",
      item: "Instalações",
      unidade: "—",
      qtd: "—",
      valor: "R$ 217.600,00",
      inicio: "01/06/2026",
      fim: "30/06/2026",
    },
    {
      cod: "2.1",
      tipo: "activity",
      item: "Infra elétrica",
      unidade: "vb",
      qtd: "1",
      valor: "R$ 84.500,00",
      inicio: "01/06/2026",
      fim: "14/06/2026",
    },
  ],
  "PRJ-2024-021": [
    { cod: "1", tipo: "summary", item: "Adequações internas", unidade: "—", qtd: "—", valor: "R$ 95.300,00", inicio: "10/06/2026", fim: "15/07/2026" },
    { cod: "1.1", tipo: "activity", item: "Readequação de layout", unidade: "m²", qtd: "120", valor: "R$ 45.200,00", inicio: "10/06/2026", fim: "28/06/2026" },
    { cod: "1.2", tipo: "activity", item: "Acabamentos", unidade: "vb", qtd: "1", valor: "R$ 50.100,00", inicio: "29/06/2026", fim: "15/07/2026" },
  ],
};

const linhaBaseItens = [
  { item: "1. Itens de civil", fisico: "0% → 100%", jan: "R$ 0,00", fev: "R$ 42.500,00", mar: "R$ 106.430,00", total: "R$ 148.930,00" },
  { item: "1.1 Pintura de paredes", fisico: "0% → 100%", jan: "R$ 0,00", fev: "R$ 39.998,92", mar: "R$ 0,00", total: "R$ 39.998,92" },
  { item: "1.2 Demolição controlada", fisico: "0% → 100%", jan: "R$ 0,00", fev: "R$ 2.501,08", mar: "R$ 25.948,92", total: "R$ 28.450,00" },
  { item: "2. Instalações", fisico: "0% → 100%", jan: "R$ 0,00", fev: "R$ 0,00", mar: "R$ 217.600,00", total: "R$ 217.600,00" },
];



const baselineRows = [
  { cod: "1", desc: "SERVIÇOS PRELIMINARES", peso: "5,12%", inicio: "18/02/26", fim: "31/03/26", summary: true, start: 0, span: 16 },
  { cod: "1.1", desc: "Licenças e Taxas", peso: "1,20%", inicio: "18/02/26", fim: "18/03/26", start: 0, span: 5 },
  { cod: "1.2", desc: "Canteiro de Obras", peso: "1,80%", inicio: "18/02/26", fim: "20/02/26", start: 1, span: 3 },
  { cod: "1.3", desc: "Mobilização", peso: "2,12%", inicio: "18/02/26", fim: "24/02/26", start: 3, span: 7 },
  { cod: "2", desc: "INFRAESTRUTURA", peso: "12,45%", inicio: "18/02/26", fim: "20/03/26", summary: true, start: 0, span: 28 },
  { cod: "2.1", desc: "Fundações", peso: "6,20%", inicio: "18/02/26", fim: "10/03/26", start: 2, span: 18 },
  { cod: "2.2", desc: "Contenções", peso: "3,15%", inicio: "18/02/26", fim: "15/03/26", start: 4, span: 20 },
  { cod: "2.3", desc: "Impermeabilização", peso: "3,10%", inicio: "25/02/26", fim: "20/03/26", start: 8, span: 21 },
  { cod: "3", desc: "SUPERESTRUTURA", peso: "18,30%", inicio: "24/02/26", fim: "20/03/26", summary: true, start: 5, span: 26 },
  { cod: "3.1", desc: "Pilares", peso: "6,50%", inicio: "24/02/26", fim: "05/03/26", start: 5, span: 10 },
  { cod: "3.2", desc: "Vigas", peso: "6,20%", inicio: "03/03/26", fim: "15/03/26", start: 13, span: 13 },
  { cod: "3.3", desc: "Lajes", peso: "5,60%", inicio: "10/03/26", fim: "20/03/26", start: 20, span: 11 },
  { cod: "4", desc: "ALVENARIA", peso: "8,75%", inicio: "05/03/26", fim: "31/03/26", summary: true, start: 12, span: 30 },
  { cod: "4.1", desc: "Alvenaria de Vedação", peso: "6,10%", inicio: "05/03/26", fim: "31/03/26", start: 12, span: 30 },
  { cod: "4.2", desc: "Vergas e Contravergas", peso: "2,65%", inicio: "15/03/26", fim: "31/03/26", start: 22, span: 18 },
  { cod: "5", desc: "INSTALAÇÕES", peso: "15,80%", inicio: "10/03/26", fim: "31/03/26", summary: true, start: 18, span: 25 },
  { cod: "5.1", desc: "Hidráulicas", peso: "6,20%", inicio: "10/03/26", fim: "31/03/26", start: 18, span: 25 },
  { cod: "5.2", desc: "Elétricas", peso: "6,70%", inicio: "12/03/26", fim: "31/03/26", start: 20, span: 23 },
  { cod: "5.3", desc: "Combate a Incêndio", peso: "2,90%", inicio: "15/03/26", fim: "31/03/26", start: 23, span: 19 },
];

const baselineDays = [
  "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31",
  "01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30"
];

const acompanhamento = [
  { item: "1. Itens de civil", planejado: 72, real: 66, financeiroPlan: "R$ 148.930,00", financeiroReal: "R$ 126.540,00" },
  { item: "1.1 Pintura de paredes", planejado: 100, real: 92, financeiroPlan: "R$ 39.998,92", financeiroReal: "R$ 36.799,00" },
  { item: "1.2 Demolição controlada", planejado: 100, real: 100, financeiroPlan: "R$ 28.450,00", financeiroReal: "R$ 28.450,00" },
  { item: "2. Instalações", planejado: 48, real: 36, financeiroPlan: "R$ 217.600,00", financeiroReal: "R$ 156.200,00" },
];

const medicoes = [
  {
    num: "PRJ-2024-018",
    projeto: "Retrofit Centro Cirúrgico",
    unidade: "Bela Vista",
    obra: { status: "Preenchida", valor: "R$ 126.540,00", responsavel: "Eduardo Nunes", data: "14/05/2026" },
    fornecedor: { status: "Enviada", valor: "R$ 132.870,00", fornecedor: "Construtora Delta", data: "13/05/2026" },
  },
  {
    num: "PRJ-2024-021",
    projeto: "Adequação Ambulatórios",
    unidade: "Jardins",
    obra: { status: "Pendente", valor: "—", responsavel: "Renata Alves", data: "—" },
    fornecedor: { status: "Enviada", valor: "R$ 54.320,00", fornecedor: "Beta Engenharia", data: "12/05/2026" },
  },
];

const relatorios = [
  { num: "PRJ-2024-018", projeto: "Retrofit Centro Cirúrgico", fornecedor: "Construtora Delta", data: "14/05/2026", periodo: "Semanal", status: "Entregue", fotos: 42 },
  { num: "PRJ-2024-021", projeto: "Adequação Ambulatórios", fornecedor: "Beta Engenharia", data: "12/05/2026", periodo: "Mensal", status: "Entregue", fotos: 28 },
  { num: "PRJ-2025-002", projeto: "Reforma CTI Adulto", fornecedor: "Fornecedor a definir", data: "—", periodo: "Semanal", status: "Pendente", fotos: 0 },
];

function statusClass(value) {
  if (["Entregue", "Concluído", "Em obra", "No prazo", "Preenchida", "Enviada"].includes(value)) return "ok";
  if (["Atrasado", "Crítico"].includes(value)) return "late";
  return "warn";
}

function SelectField({ value, onChange, options }) {
  return (
    <select
      value={value}
      onChange={onChange}
      style={{
        width: "100%",
        height: 34,
        border: "1px solid #d8e2ee",
        borderRadius: 6,
        padding: "0 10px",
        fontSize: 13,
        fontWeight: 700,
        color: "#1f2d44",
        background: "#fff",
        outline: "none",
      }}
    >
      {options.map((option) => (
        <option key={option} value={option}>{option}</option>
      ))}
    </select>
  );
}

function ProgressInline({ value, color = "#0876ff" }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 42px", alignItems: "center", gap: 10 }}>
      <span className="mini-track" style={{ height: 8 }}>
        <span className="mini-fill" style={{ width: `${value}%`, background: color }} />
      </span>
      <strong style={{ fontSize: 12, color: "#111827" }}>{value}%</strong>
    </div>
  );
}

function ObraExpandableRow({ projeto, children, expanded, onToggle }) {
  return (
    <>
      <tr>
        <td>
          <button className="row-toggle" onClick={onToggle} title="Expandir projeto">
            {expanded ? <ChevronDown /> : <ChevronRight />}
          </button>
        </td>
        <td style={{ fontWeight: 800 }}>{projeto.num}</td>
        <td>{projeto.projeto}</td>
        <td>{projeto.unidade}</td>
        <td>{projeto.complexidade}</td>
        <td>{projeto.sla}</td>
        <td>{projeto.responsavel}</td>
        <td><span className={`status ${statusClass(projeto.pi)}`}>{projeto.pi}</span></td>
        <td><span className={`status ${statusClass(projeto.status)}`}>{projeto.status}</span></td>
        <td><MoreVertical /></td>
      </tr>
      {expanded && (
        <tr>
          <td colSpan={10} style={{ background: "#f8fbff", padding: 0 }}>
            {children}
          </td>
        </tr>
      )}
    </>
  );
}

export default function ObrasPage() {
  const [activeTab, setActiveTab] = useState("novos");
  const [assumidos, setAssumidos] = useState([]);
  const [responsaveis, setResponsaveis] = useState(() =>
    Object.fromEntries(novosProjetosBase.map((p) => [p.num, p.responsavel]))
  );
  const [expanded, setExpanded] = useState("PRJ-2024-018");
  const [linhaBaseSub, setLinhaBaseSub] = useState("fisica");
  const [acompSub, setAcompSub] = useState("curva");

  const novosProjetos = useMemo(
    () => novosProjetosBase.filter((p) => !assumidos.includes(p.num)),
    [assumidos]
  );

  const projetosAssumidos = useMemo(
    () => novosProjetosBase
      .filter((p) => assumidos.includes(p.num))
      .map((p) => ({
        ...p,
        responsavel: responsaveis[p.num] || p.responsavel,
        status: p.pi === "Entregue" ? "Em obra" : "Aguardando PI",
      })),
    [assumidos, responsaveis]
  );

  const listaProjetos = useMemo(
    () => [...projetosAssumidos, ...projetosObraBase],
    [projetosAssumidos]
  );

  function assumirProjeto(num) {
    setAssumidos((prev) => (prev.includes(num) ? prev : [...prev, num]));
  }

  return (
    <AppLayout subtitle="Controle operacional, físico-financeiro e documental da execução das obras.">
      <div className="page-head">
        <div className="title">
          <span className="title-icon"><Construction /></span>
          <h1>Obras</h1>
        </div>
      </div>

      <div className="tabs" style={{ gap: 24, overflowX: "auto", whiteSpace: "nowrap" }}>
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

      {activeTab === "novos" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Novos Projetos para Obras</h2>
            <div className="tools">
              <label className="search"><Search /><input placeholder="Buscar projeto..." /></label>
              <button className="btn-filter"><SlidersHorizontal />Filtros</button>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Nº Projeto</th><th>Projeto</th><th>Unidade</th><th>Complexidade</th><th>SLA</th><th>Responsável</th><th>PI</th><th>Assumir</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {novosProjetos.map((p) => (
                <tr key={p.num}>
                  <td style={{ fontWeight: 800 }}>{p.num}</td>
                  <td>{p.projeto}</td>
                  <td>{p.unidade}</td>
                  <td>{p.complexidade}</td>
                  <td>{p.sla}</td>
                  <td style={{ minWidth: 180 }}>
                    <SelectField
                      value={responsaveis[p.num] || p.responsavel}
                      options={RESPONSAVEIS_OBRA}
                      onChange={(e) => setResponsaveis((prev) => ({ ...prev, [p.num]: e.target.value }))}
                    />
                  </td>
                  <td><span className={`status ${statusClass(p.pi)}`}>{p.pi}</span></td>
                  <td>
                    <label className="assume-check">
                      <input type="checkbox" onChange={() => assumirProjeto(p.num)} />
                      <span><CheckCircle2 />Assumir</span>
                    </label>
                  </td>
                  <td><span className="status warn">{p.status}</span></td>
                </tr>
              ))}
              {novosProjetos.length === 0 && (
                <tr><td colSpan={9} style={{ textAlign: "center", color: "#64748b", padding: 34 }}>Nenhum projeto aguardando aceite de Obras.</td></tr>
              )}
            </tbody>
          </table>
          <div className="table-footer"><span>{novosProjetos.length} projetos aguardando responsável de obra</span></div>
        </div>
      )}

      {activeTab === "lista" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Lista de Projetos em Obras</h2>
            <div className="tools">
              <label className="search"><Search /><input placeholder="Buscar projeto..." /></label>
              <button className="btn-filter"><SlidersHorizontal />Filtros</button>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr><th>Nº Projeto</th><th>Projeto</th><th>Unidade</th><th>Complexidade</th><th>SLA</th><th>Responsável</th><th>PI</th><th>Status</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {listaProjetos.map((p) => (
                <tr key={p.num}>
                  <td style={{ fontWeight: 800 }}>{p.num}</td>
                  <td>{p.projeto}</td>
                  <td>{p.unidade}</td>
                  <td>{p.complexidade}</td>
                  <td>{p.sla}</td>
                  <td>{p.responsavel}</td>
                  <td><span className={`status ${statusClass(p.pi)}`}>{p.pi}</span></td>
                  <td><span className={`status ${statusClass(p.status)}`}>{p.status}</span></td>
                  <td><MoreVertical /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-footer"><span>{listaProjetos.length} projetos ativos na execução</span></div>
        </div>
      )}

      {activeTab === "cronogramaMacro" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Cronograma Macro de Obras</h2>
            <div className="tools">
              <button className="btn-filter"><Plus />Adicionar macroetapa</button>
              <label className="search"><Search /><input placeholder="Buscar projeto..." /></label>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr><th></th><th>Nº Projeto</th><th>Projeto</th><th>Unidade</th><th>Complexidade</th><th>SLA</th><th>Responsável</th><th>PI</th><th>Status</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {listaProjetos.map((p) => (
                <ObraExpandableRow
                  key={p.num}
                  projeto={p}
                  expanded={expanded === p.num}
                  onToggle={() => setExpanded(expanded === p.num ? null : p.num)}
                >
                  <div style={{ padding: 18 }}>
                    <table className="table" style={{ background: "#fff", border: "1px solid #e4edf7", borderRadius: 10, overflow: "hidden" }}>
                      <thead><tr><th>Macroetapa</th><th>Início</th><th>Duração</th><th>Final</th><th>SLA</th><th>Status</th></tr></thead>
                      <tbody>
                        {(macroEtapasObras[p.num] || []).map((m) => (
                          <tr key={m.etapa}>
                            <td style={{ fontWeight: 700 }}>{m.etapa}</td>
                            <td>{m.inicio}</td><td>{m.duracao}</td><td>{m.fim}</td><td>{m.sla}</td>
                            <td><span className={`status ${statusClass(m.status)}`}>{m.status}</span></td>
                          </tr>
                        ))}
                        {!macroEtapasObras[p.num] && (
                          <tr><td colSpan={6} style={{ textAlign: "center", color: "#64748b", padding: 24 }}>Nenhuma macroetapa cadastrada. Use “Adicionar macroetapa”.</td></tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </ObraExpandableRow>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "cronogramaObras" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Cronograma de Obras — EAP</h2>
            <div className="tools">
              <button className="btn-filter"><Plus />Adicionar item</button>
              <label className="search"><Search /><input placeholder="Buscar projeto ou item..." /></label>
            </div>
          </div>
          <table className="table">
            <thead>
              <tr><th></th><th>Nº Projeto</th><th>Projeto</th><th>Unidade</th><th>Complexidade</th><th>SLA</th><th>Responsável</th><th>PI</th><th>Status</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {listaProjetos.map((p) => (
                <ObraExpandableRow
                  key={p.num}
                  projeto={p}
                  expanded={expanded === p.num}
                  onToggle={() => setExpanded(expanded === p.num ? null : p.num)}
                >
                  <div className="eap-scroll-panel">
                    <table className="table eap-compact-table" style={{ background: "#fff", border: "1px solid #e4edf7" }}>
                      <thead><tr><th>Código</th><th>Item</th><th>Unid.</th><th>Qtd.</th><th>R$</th><th>Início</th><th>Final</th></tr></thead>
                      <tbody>
                        {(eapProjetos[p.num] || []).map((item) => (
                          <tr key={item.cod} style={{ background: item.tipo === "summary" ? "#f4f8ff" : "#fff" }}>
                            <td style={{ fontWeight: 900 }}>{item.cod}</td>
                            <td style={{ fontWeight: item.tipo === "summary" ? 900 : 600, paddingLeft: item.tipo === "activity" ? 28 : 14 }}>{item.item}</td>
                            <td>{item.unidade}</td><td>{item.qtd}</td><td style={{ fontWeight: 800 }}>{item.valor}</td><td>{item.inicio}</td><td>{item.fim}</td>
                          </tr>
                        ))}
                        {!eapProjetos[p.num] && (
                          <tr><td colSpan={7} style={{ textAlign: "center", color: "#64748b", padding: 24 }}>Nenhum item EAP cadastrado para este projeto.</td></tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </ObraExpandableRow>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "linhaBase" && (
        <div>
          <div className="card baseline-top-card">
            <div className="baseline-strip compact">
              <div><span>Projeto/Obra</span><strong>BV — TER — SulAmérica</strong></div>
              <div><span>Unidade</span><strong>Tatuapé — SP</strong></div>
              <div><span>Responsável</span><strong>Beatriz Lima</strong></div>
              <div><span>Data referência</span><strong>19/05/2026</strong></div>
              <div><span>Data início</span><strong>18/02/2026</strong></div>
              <div><span>Data fim</span><strong>31/03/2026</strong></div>
              <div className="baseline-planned"><span>Avanço físico (planejado)</span><strong>42,68%</strong></div>
              <div className="baseline-planned green"><span>Avanço financeiro (planejado)</span><strong>38,65%</strong></div>
            </div>
          </div>

          <div className="tabs compact-tabs">
            <button className={`tab ${linhaBaseSub === "fisica" ? "active" : ""}`} onClick={() => setLinhaBaseSub("fisica")}>Linha de Base Física</button>
            <button className={`tab ${linhaBaseSub === "financeira" ? "active" : ""}`} onClick={() => setLinhaBaseSub("financeira")}>Linha de Base Financeira</button>
            <button className={`tab ${linhaBaseSub === "curva" ? "active" : ""}`} onClick={() => setLinhaBaseSub("curva")}>Curva S Planejada</button>
          </div>

          <div className="card table-card baseline-gantt-card">
            <div className="table-head baseline-head">
              <div className="baseline-display-switch">
                <span>Exibição:</span>
                <button className="active">Diária</button>
                <button>Semanal</button>
                <button>Mensal</button>
              </div>
              <div className="tools">
                <button className="btn-filter">Hoje</button>
                <button className="btn-filter"><Download />Exportar</button>
              </div>
            </div>

            {linhaBaseSub === "fisica" && (
              <div className="baseline-grid-shell">
                <div className="baseline-left-pane">
                  <table className="baseline-left-table">
                    <thead>
                      <tr><th>Cód.</th><th>Descrição (EAP)</th><th>Peso (%)</th><th>Início</th><th>Fim</th></tr>
                    </thead>
                    <tbody>
                      {baselineRows.map((row) => (
                        <tr key={row.cod} className={row.summary ? "summary-row" : "activity-row"}>
                          <td>{row.summary ? <><ChevronDown size={13}/> {row.cod}</> : row.cod}</td>
                          <td>{row.desc}</td>
                          <td>{row.peso}</td>
                          <td>{row.inicio}</td>
                          <td>{row.fim}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="baseline-right-pane">
                  <div className="baseline-timeline" style={{ width: baselineDays.length * 38 }}>
                    <div className="timeline-months">
                      <span style={{ gridColumn: "1 / 18" }}>MAIO / 2026</span>
                      <span style={{ gridColumn: "18 / 48" }}>JUNHO / 2026</span>
                    </div>
                    <div className="timeline-days">
                      {baselineDays.map((day, idx) => <div key={`${day}-${idx}`} className={day === "19" && idx === 4 ? "today" : ""}>{day}<small>{["SEX","SÁB","DOM","SEG","TER","QUA","QUI"][idx % 7]}</small></div>)}
                    </div>
                    <div className="timeline-body">
                      {baselineRows.map((row) => (
                        <div key={row.cod} className={`timeline-row ${row.summary ? "summary" : "activity"}`}>
                          <span
                            className="timeline-bar"
                            style={{ left: row.start * 38 + 4, width: row.span * 38 - 8 }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {linhaBaseSub === "financeira" && (
              <div className="baseline-scroll-wrap">
                <table className="table baseline-table financial-baseline-table">
                  <thead>
                    <tr><th>Cód.</th><th>Descrição (EAP)</th><th>Peso (%)</th><th>Valor Total (R$)</th><th>FEV/26</th><th>MAR/26</th><th>ABR/26</th><th>MAI/26</th><th>JUN/26</th><th>JUL/26</th><th>AGO/26</th><th>SET/26</th><th>Total (R$)</th></tr>
                  </thead>
                  <tbody>
                    {baselineRows.slice(0, 12).map((row, idx) => (
                      <tr key={row.cod} className={row.summary ? "summary-row" : "activity-row"}>
                        <td>{row.cod}</td><td>{row.desc}</td><td>{row.peso}</td><td>R$ {(98000 + idx*23540).toLocaleString('pt-BR')},00</td>
                        <td>{idx % 2 ? "-" : "R$ 12.500,00"}</td><td>R$ 18.400,00</td><td>R$ 24.800,00</td><td>R$ 30.000,00</td><td>R$ 22.500,00</td><td>{idx % 3 ? "-" : "R$ 15.000,00"}</td><td>-</td><td>-</td><td>R$ {(120000 + idx*26000).toLocaleString('pt-BR')},00</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {linhaBaseSub === "curva" && (
              <div className="curve-placeholder">
                <BarChart3 />
                <span>Curva S planejada com evolução física e financeira acumulada por período.</span>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === "acompanhamento" && (
        <div>
          <div className="tabs compact-tabs">
            <button className={`tab ${acompSub === "curva" ? "active" : ""}`} onClick={() => setAcompSub("curva")}>Curva S Real x Planejada</button>
            <button className={`tab ${acompSub === "financeiro" ? "active" : ""}`} onClick={() => setAcompSub("financeiro")}>Financeiro Planejado x Real</button>
            <button className={`tab ${acompSub === "fisico" ? "active" : ""}`} onClick={() => setAcompSub("fisico")}>Físico Real x Planejado</button>
          </div>

          <div className="card table-card">
            <div className="table-head">
              <h2>Acompanhamento Físico-Financeiro</h2>
              <div className="tools">
                <button className="btn-filter"><FileText />Registrar avanço diário</button>
                <button className="btn-filter"><Download />Exportar</button>
              </div>
            </div>
            <table className="table">
              <thead><tr><th>Item</th><th>Físico Planejado</th><th>Físico Real</th><th>Financeiro Planejado</th><th>Financeiro Real</th><th>Status</th></tr></thead>
              <tbody>
                {acompanhamento.map((item) => (
                  <tr key={item.item}>
                    <td style={{ fontWeight: 800 }}>{item.item}</td>
                    <td><ProgressInline value={item.planejado} color="#0876ff" /></td>
                    <td><ProgressInline value={item.real} color={item.real >= item.planejado ? "#27b878" : "#f6b323"} /></td>
                    <td>{item.financeiroPlan}</td>
                    <td style={{ fontWeight: 800 }}>{item.financeiroReal}</td>
                    <td><span className={`status ${item.real >= item.planejado ? "ok" : "warn"}`}>{item.real >= item.planejado ? "No prazo" : "Atenção"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="curve-placeholder">
              <BarChart3 />
              <span>Visualização preparada para mesclar Curva S real x planejada, físico e financeiro.</span>
            </div>
          </div>
        </div>
      )}

      {activeTab === "medicoes" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Medições</h2>
            <div className="tools">
              <label className="search"><Search /><input placeholder="Buscar projeto..." /></label>
              <button className="btn-filter"><SlidersHorizontal />Filtros</button>
            </div>
          </div>
          <table className="table">
            <thead><tr><th></th><th>Nº Projeto</th><th>Projeto</th><th>Unidade</th><th>Responsável</th><th>Status PI</th><th>Ações</th></tr></thead>
            <tbody>
              {medicoes.map((p) => {
                const projetoRef = listaProjetos.find((x) => x.num === p.num) || {};
                return (
                  <React.Fragment key={p.num}>
                    <tr>
                      <td><button className="row-toggle" onClick={() => setExpanded(expanded === p.num ? null : p.num)}>{expanded === p.num ? <ChevronDown /> : <ChevronRight />}</button></td>
                      <td style={{ fontWeight: 800 }}>{p.num}</td><td>{p.projeto}</td><td>{p.unidade}</td><td>{projetoRef.responsavel || "—"}</td><td><span className="status ok">Entregue</span></td><td><MoreVertical /></td>
                    </tr>
                    {expanded === p.num && (
                      <tr>
                        <td colSpan={7} style={{ background: "#f8fbff", padding: 18 }}>
                          <div className="measurement-grid">
                            <div className="measurement-card">
                              <h3>Medição — Obras</h3>
                              <p><b>Status:</b> {p.obra.status}</p>
                              <p><b>Valor:</b> {p.obra.valor}</p>
                              <p><b>Responsável:</b> {p.obra.responsavel}</p>
                              <button className="btn-filter"><FileText />Gerar relatório de medição</button>
                            </div>
                            <div className="measurement-card">
                              <h3>Medição — Fornecedor</h3>
                              <p><b>Status:</b> {p.fornecedor.status}</p>
                              <p><b>Valor:</b> {p.fornecedor.valor}</p>
                              <p><b>Fornecedor:</b> {p.fornecedor.fornecedor}</p>
                              <button className="btn-filter"><FileText />Gerar relatório de medição</button>
                            </div>
                            <div className="measurement-card highlight">
                              <h3>Comparativo</h3>
                              <p>Compare automaticamente a medição do engenheiro com a medição enviada pelo fornecedor.</p>
                              <button className="btn-primary" style={{ height: 40 }}><ClipboardList />Gerar relatório comparativo</button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "relatorio" && (
        <div className="card table-card">
          <div className="table-head">
            <h2>Relatório Fotográfico</h2>
            <div className="tools">
              <button className="btn-filter"><Camera />Gerar relatório</button>
              <label className="search"><Search /><input placeholder="Buscar relatório..." /></label>
            </div>
          </div>
          <table className="table">
            <thead><tr><th>Nº Projeto</th><th>Projeto</th><th>Fornecedor</th><th>Data entrega</th><th>Periodicidade</th><th>Fotos</th><th>Status</th><th>Ações</th></tr></thead>
            <tbody>
              {relatorios.map((r) => (
                <tr key={r.num+r.data}>
                  <td style={{ fontWeight: 800 }}>{r.num}</td>
                  <td>{r.projeto}</td>
                  <td>{r.fornecedor}</td>
                  <td>{r.data}</td>
                  <td>{r.periodo}</td>
                  <td>{r.fotos}</td>
                  <td><span className={`status ${statusClass(r.status)}`}>{r.status}</span></td>
                  <td><button className="btn-filter"><Camera />Gerar relatório</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AppLayout>
  );
}
