import React, { useMemo, useState } from "react";
import {
  Folder,
  Upload,
  Download,
  Search,
  SlidersHorizontal,
  MoreVertical,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
} from "lucide-react";
import AppLayout from "../components/AppLayout.jsx";
import { useNovos, useLista, useAssumirProjeto } from "../hooks/useProjetos";
import { useUsers } from "../hooks/useUsers";

const MAIN_TABS = [
  { id: "novos",     label: "Novos Projetos"    },
  { id: "lista",     label: "Lista de Projetos"  },
  { id: "cronograma", label: "Cronograma Macro"  },
];

// ─── Cronograma Macro permanece estático (integração futura) ──────────────────
const cronogramaMacro = {
  "PRJ-2025-001": [
    { etapa: "Estudo Preliminar", inicio: "10/01/2025", duracao: "45 dias", fim: "24/02/2025", sla: "SLA Padrão", status: "No prazo" },
    { etapa: "TAP",               inicio: "24/02/2025", duracao: "1 dia",   fim: "25/02/2025", sla: "SLA Padrão", status: "Pendente" },
    { etapa: "Elaboração dos Projetos", inicio: "25/02/2025", duracao: "205 dias", fim: "18/09/2025", sla: "SLA Padrão", status: "Planejado" },
  ],
  "PRJ-2025-002": [
    { etapa: "Estudo Preliminar", inicio: "15/02/2025", duracao: "30 dias", fim: "17/03/2025", sla: "SLA Padrão", status: "No prazo" },
    { etapa: "TAP",               inicio: "17/03/2025", duracao: "1 dia",   fim: "18/03/2025", sla: "SLA Padrão", status: "Pendente" },
    { etapa: "Compatibilização",  inicio: "18/03/2025", duracao: "45 dias", fim: "02/05/2025", sla: "SLA Padrão", status: "Planejado" },
  ],
  "PRJ-2024-018": [
    { etapa: "Estudo Preliminar", inicio: "20/11/2024", duracao: "45 dias",  fim: "04/01/2025", sla: "SLA Padrão", status: "Concluído" },
    { etapa: "TAP",               inicio: "04/01/2025", duracao: "1 dia",    fim: "05/01/2025", sla: "SLA Padrão", status: "Entregue" },
    { etapa: "Elaboração dos Projetos", inicio: "05/01/2025", duracao: "205 dias", fim: "29/07/2025", sla: "SLA Padrão", status: "Em andamento" },
  ],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function statusClass(value) {
  if (["Entregue", "Concluído", "No prazo", "Em desenvolvimento"].includes(value)) return "ok";
  if (["Atrasado", "Pendência", "Aguardando TAP"].includes(value)) return "late";
  return "warn";
}

function tapClass(value) {
  return value === "Entregue" ? "ok" : "warn";
}

function mapComplexidade(c) {
  return c === "ALTA" ? "Alta" : c === "MEDIA" ? "Média" : "Baixa";
}

function mapSla(s) {
  return s === "PADRAO" ? "SLA Padrão" : "SLA Personalizado";
}

// Transforma projeto da API → formato esperado pelo template (Novos)
function toNovoProjeto(p) {
  return {
    _id:         p.id,
    num:         p.numero,
    projeto:     p.nome,
    unidade:     p.unidade,
    complexidade: mapComplexidade(p.complexidade),
    sla:         mapSla(p.slaType),
    status:      "Aguardando aceite",
    dataCadastro: new Date(p.dataInicio).toLocaleDateString("pt-BR"),
    tap:         "Pendente",
  };
}

// Transforma projeto da API → formato esperado pelo template (Lista)
function toListaProjeto(p) {
  const area = p.projectAreas?.find((a) => a.area === "PROJETOS");
  return {
    _id:          p.id,
    num:          p.numero,
    projeto:      p.nome,
    unidade:      p.unidade,
    complexidade: mapComplexidade(p.complexidade),
    sla:          mapSla(p.slaType),
    responsavel:  area?.responsavel?.nome ?? "—",
    tap:          area?.tapStatus === "ENTREGUE" ? "Entregue" : "Pendente",
    status:       area?.tapStatus === "ENTREGUE" ? "Em desenvolvimento" : "Aguardando TAP",
    dataCadastro: new Date(p.dataInicio).toLocaleDateString("pt-BR"),
  };
}

// ─── SelectField (aceita objetos { id, nome }) ────────────────────────────────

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
      <option value="">Selecionar...</option>
      {options.map((opt) => (
        <option key={opt.id} value={opt.id}>{opt.nome}</option>
      ))}
    </select>
  );
}

// ─── Componente principal ─────────────────────────────────────────────────────

export default function ProjetosPage() {
  const [mainTab,        setMainTab]        = useState("novos");
  const [responsaveisIds, setResponsaveisIds] = useState({});
  const [expanded,       setExpanded]       = useState("PRJ-2025-001");

  const { data: novosData = [], isLoading: loadingNovos } = useNovos();
  const { data: listaData = [], isLoading: loadingLista } = useLista();
  const { data: usersData = [] }                          = useUsers();
  const assumirMutation                                   = useAssumirProjeto();

  const novosProjetos = useMemo(() => novosData.map(toNovoProjeto),  [novosData]);
  const listaProjetos = useMemo(() => listaData.map(toListaProjeto), [listaData]);

  function assumirProjeto(num) {
    const projeto      = novosProjetos.find((p) => p.num === num);
    const responsavelId = responsaveisIds[num];
    if (!projeto || !responsavelId) return;
    assumirMutation.mutate({ id: projeto._id, responsavelId });
  }

  return (
    <AppLayout subtitle="Cadastro, aceite e desenvolvimento técnico dos projetos.">
      <div className="page-head">
        <div className="title">
          <span className="title-icon"><Folder /></span>
          <h1>Projetos</h1>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn-filter"><Upload size={16} />Importar</button>
          <button className="btn-filter"><Download size={16} />Exportar</button>
        </div>
      </div>

      <div className="tabs">
        {MAIN_TABS.map(({ id, label }) => (
          <button
            key={id}
            className={`tab ${mainTab === id ? "active" : ""}`}
            onClick={() => setMainTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ── NOVOS PROJETOS ──────────────────────────────────────────────── */}
      {mainTab === "novos" && (
        <div className="card table-card">
          <div className="table-head">
            <div>
              <h2>Novos Projetos</h2>
              <p style={{ margin: "4px 0 0", color: "var(--muted)", fontSize: 13 }}>
                Projetos criados por Planejamento aguardando definição de responsável e aceite técnico.
              </p>
            </div>
            <div className="tools">
              <label className="search"><Search /><input placeholder="Buscar projeto..." /></label>
              <button className="btn-filter"><SlidersHorizontal />Filtros</button>
            </div>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table className="table table--nowrap" style={{ minWidth: 1180 }}>
              <thead>
                <tr>
                  <th>Nº Projeto</th>
                  <th>Projeto</th>
                  <th>Unidade</th>
                  <th>Complexidade</th>
                  <th>SLA</th>
                  <th>Responsável</th>
                  <th>Aceite</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {loadingNovos ? (
                  <tr>
                    <td colSpan="9" style={{ textAlign: "center", color: "var(--muted)", padding: 32 }}>
                      Carregando...
                    </td>
                  </tr>
                ) : novosProjetos.length === 0 ? (
                  <tr>
                    <td colSpan="9" style={{ textAlign: "center", color: "var(--muted)", padding: 32 }}>
                      Nenhum projeto pendente de aceite técnico.
                    </td>
                  </tr>
                ) : (
                  novosProjetos.map((projeto) => (
                    <tr key={projeto.num}>
                      <td>{projeto.num}</td>
                      <td style={{ fontWeight: 700 }}>{projeto.projeto}</td>
                      <td>{projeto.unidade}</td>
                      <td>{projeto.complexidade}</td>
                      <td>{projeto.sla}</td>
                      <td style={{ minWidth: 180 }}>
                        <SelectField
                          value={responsaveisIds[projeto.num] || ""}
                          onChange={(e) =>
                            setResponsaveisIds((prev) => ({ ...prev, [projeto.num]: e.target.value }))
                          }
                          options={usersData}
                        />
                      </td>
                      <td>
                        <label className="assume-check">
                          <input
                            type="checkbox"
                            disabled={assumirMutation.isPending || !responsaveisIds[projeto.num]}
                            onChange={() => assumirProjeto(projeto.num)}
                          />
                          <span><CheckCircle2 />Assumir</span>
                        </label>
                      </td>
                      <td><span className="status warn">{projeto.status}</span></td>
                      <td><MoreVertical /></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="table-footer">
            <span>{novosProjetos.length} projeto(s) aguardando aceite</span>
            <span style={{ color: "var(--muted)", fontSize: 12 }}>
              Selecione um responsável antes de assumir. O projeto migra para Lista de Projetos.
            </span>
          </div>
        </div>
      )}

      {/* ── LISTA DE PROJETOS ────────────────────────────────────────────── */}
      {mainTab === "lista" && (
        <div className="card table-card">
          <div className="table-head">
            <div>
              <h2>Lista de Projetos</h2>
              <p style={{ margin: "4px 0 0", color: "var(--muted)", fontSize: 13 }}>
                Projetos assumidos pela equipe técnica e em desenvolvimento.
              </p>
            </div>
            <div className="tools">
              <label className="search"><Search /><input placeholder="Buscar projeto..." /></label>
              <button className="btn-filter"><SlidersHorizontal />Filtros</button>
            </div>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table className="table table--nowrap" style={{ minWidth: 1120 }}>
              <thead>
                <tr>
                  <th>Nº Projeto</th>
                  <th>Projeto</th>
                  <th>Unidade</th>
                  <th>Complexidade</th>
                  <th>SLA</th>
                  <th>Responsável</th>
                  <th>TAP</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {loadingLista ? (
                  <tr>
                    <td colSpan="9" style={{ textAlign: "center", color: "var(--muted)", padding: 32 }}>
                      Carregando...
                    </td>
                  </tr>
                ) : (
                  listaProjetos.map((projeto) => (
                    <tr key={projeto.num}>
                      <td>{projeto.num}</td>
                      <td style={{ fontWeight: 700 }}>{projeto.projeto}</td>
                      <td>{projeto.unidade}</td>
                      <td>{projeto.complexidade}</td>
                      <td>{projeto.sla}</td>
                      <td>{projeto.responsavel}</td>
                      <td><span className={`status ${tapClass(projeto.tap)}`}>{projeto.tap}</span></td>
                      <td><span className={`status ${statusClass(projeto.status)}`}>{projeto.status}</span></td>
                      <td><MoreVertical /></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="table-footer">
            <span>{listaProjetos.length} projetos em carteira técnica</span>
          </div>
        </div>
      )}

      {/* ── CRONOGRAMA MACRO ─────────────────────────────────────────────── */}
      {mainTab === "cronograma" && (
        <div className="card table-card">
          <div className="table-head">
            <div>
              <h2>Cronograma Macro por Projeto</h2>
              <p style={{ margin: "4px 0 0", color: "var(--muted)", fontSize: 13 }}>
                Etapas encadeadas: a primeira inicia na data de cadastro; as seguintes acompanham o término da etapa anterior.
              </p>
            </div>
            <div className="tools">
              <label className="search"><Search /><input placeholder="Buscar projeto..." /></label>
              <button className="btn-filter"><SlidersHorizontal />Filtros</button>
            </div>
          </div>

          <div style={{ display: "grid", gap: 12 }}>
            {listaProjetos.map((projeto) => {
              const isOpen = expanded === projeto.num;
              const etapas = cronogramaMacro[projeto.num] || [
                {
                  etapa: "Estudo Preliminar",
                  inicio: projeto.dataCadastro,
                  duracao: projeto.complexidade === "Alta" ? "45 dias" : projeto.complexidade === "Média" ? "30 dias" : "22 dias",
                  fim: "Calculado",
                  sla: projeto.sla,
                  status: "Planejado",
                },
                { etapa: "TAP", inicio: "Após etapa anterior", duracao: "1 dia", fim: "Calculado", sla: projeto.sla, status: "Pendente" },
              ];

              return (
                <div key={projeto.num} style={{ border: "1px solid #d8e2ee", borderRadius: 12, overflow: "hidden", background: "#fff" }}>
                  <button
                    onClick={() => setExpanded(isOpen ? "" : projeto.num)}
                    style={{
                      width: "100%",
                      border: 0,
                      background: "#fff",
                      padding: "14px 16px",
                      display: "grid",
                      gridTemplateColumns: "34px 140px 1.5fr 1fr 110px 130px 32px",
                      gap: 12,
                      alignItems: "center",
                      textAlign: "left",
                      cursor: "pointer",
                    }}
                  >
                    <span style={{ color: "#0876ff" }}>{isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}</span>
                    <strong>{projeto.num}</strong>
                    <span style={{ fontWeight: 700 }}>{projeto.projeto}</span>
                    <span>{projeto.unidade}</span>
                    <span>{projeto.complexidade}</span>
                    <span className={`status ${tapClass(projeto.tap)}`}>TAP {projeto.tap}</span>
                    <MoreVertical size={18} />
                  </button>

                  {isOpen && (
                    <div style={{ borderTop: "1px solid #edf2f7", padding: 16, background: "#fbfdff" }}>
                      <table className="table table--nowrap" style={{ minWidth: 900 }}>
                        <thead>
                          <tr>
                            <th>Macroetapa</th>
                            <th>Responsável</th>
                            <th>SLA</th>
                            <th>Duração</th>
                            <th>Início</th>
                            <th>Final</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {etapas.map((etapa, index) => (
                            <tr key={`${projeto.num}-${etapa.etapa}`}>
                              <td style={{ fontWeight: 700 }}>{index + 1}. {etapa.etapa}</td>
                              <td>{projeto.responsavel}</td>
                              <td>{etapa.sla}</td>
                              <td>{etapa.duracao}</td>
                              <td>{etapa.inicio}</td>
                              <td>{etapa.fim}</td>
                              <td><span className={`status ${statusClass(etapa.status)}`}>{etapa.status}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ color: "var(--muted)", fontSize: 12 }}>
                          Datas calculadas conforme SLA padrão/personalizado e dependência da etapa anterior.
                        </span>
                        <button className="btn-filter"><CheckCircle2 size={16} />Adicionar macroetapa</button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </AppLayout>
  );
}
