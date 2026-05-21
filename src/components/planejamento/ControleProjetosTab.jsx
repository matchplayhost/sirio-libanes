import React, { useState, useMemo } from "react";
import {
  Search,
  SlidersHorizontal,
  Download,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useControle } from "../../hooks/usePlanejamento";

const PAGE_SIZE = 12;

function mapComplexidade(c) {
  return c === "ALTA" ? "Alta" : c === "MEDIA" ? "Média" : "Baixa";
}

function mapSla(s) {
  return s === "PADRAO" ? "SLA Padrão" : "SLA Personalizado";
}

function mapStatus(s) {
  const m = {
    PLANEJAMENTO: "Planejado",
    EM_PROJETOS:  "Em andamento",
    EM_OBRAS:     "Em obras",
    CONCLUIDO:    "Concluído",
    CANCELADO:    "Cancelado",
  };
  return m[s] ?? s;
}

function complexityClass(v) {
  return v === "Alta" ? "alta" : v === "Média" ? "media" : "baixa";
}

function statusClass(v) {
  return v === "Em andamento" || v === "Em obras" ? "andamento" : "planejado";
}

function formatDate(d) {
  return d ? new Date(d).toLocaleDateString("pt-BR") : "—";
}

export default function ControleProjetosTab() {
  const [search,             setSearch]             = useState("");
  const [unidadeFilter,      setUnidadeFilter]      = useState("");
  const [complexidadeFilter, setComplexidadeFilter] = useState("");
  const [statusFilter,       setStatusFilter]       = useState("");
  const [page,               setPage]               = useState(1);

  const { data = [], isLoading } = useControle();

  const unidades = useMemo(
    () => [...new Set(data.map((p) => p.unidade))].sort(),
    [data],
  );

  const filtered = useMemo(() => {
    return data.filter((p) => {
      const displayStatus      = mapStatus(p.status);
      const displayComplexidade = mapComplexidade(p.complexidade);
      if (unidadeFilter      && p.unidade !== unidadeFilter)              return false;
      if (complexidadeFilter && displayComplexidade !== complexidadeFilter) return false;
      if (statusFilter       && displayStatus !== statusFilter)            return false;
      if (search) {
        const s = search.toLowerCase();
        if (
          !p.nome.toLowerCase().includes(s) &&
          !p.numero.toLowerCase().includes(s) &&
          !p.unidade.toLowerCase().includes(s)
        ) return false;
      }
      return true;
    });
  }, [data, search, unidadeFilter, complexidadeFilter, statusFilter]);

  const totalPages  = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated   = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function clearFilters() {
    setSearch("");
    setUnidadeFilter("");
    setComplexidadeFilter("");
    setStatusFilter("");
    setPage(1);
  }

  function withReset(setter) {
    return (e) => { setter(e.target.value); setPage(1); };
  }

  const start = filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const end   = Math.min(currentPage * PAGE_SIZE, filtered.length);

  return (
    <>
      <div className="card project-control-card">
        <div className="project-control-head">
          <div>
            <h2>Controle de Projetos</h2>
            <p>Cadastro e acompanhamento dos projetos com SLA automático por complexidade.</p>
          </div>
          <div className="project-actions">
            <button className="btn-filter" onClick={clearFilters}><SlidersHorizontal />Limpar filtros</button>
            <button className="btn-filter"><Download />Exportar</button>
          </div>
        </div>

        <div className="project-filters">
          <label className="search search--wide">
            <Search />
            <input
              placeholder="Buscar projeto..."
              value={search}
              onChange={withReset(setSearch)}
            />
          </label>
          <label className="select-filter">
            <span>Unidade</span>
            <select value={unidadeFilter} onChange={withReset(setUnidadeFilter)}>
              <option value="">Todas</option>
              {unidades.map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
          </label>
          <label className="select-filter">
            <span>Complexidade</span>
            <select value={complexidadeFilter} onChange={withReset(setComplexidadeFilter)}>
              <option value="">Todas</option>
              <option value="Baixa">Baixa</option>
              <option value="Média">Média</option>
              <option value="Alta">Alta</option>
            </select>
          </label>
          <label className="select-filter">
            <span>Situação</span>
            <select value={statusFilter} onChange={withReset(setStatusFilter)}>
              <option value="">Todas</option>
              <option value="Planejado">Planejado</option>
              <option value="Em andamento">Em andamento</option>
              <option value="Em obras">Em obras</option>
              <option value="Concluído">Concluído</option>
            </select>
          </label>
        </div>

        <div className="project-table-wrap">
          {isLoading ? (
            <div style={{ padding: 32, textAlign: "center", color: "var(--muted)" }}>
              Carregando projetos...
            </div>
          ) : (
            <table className="table project-table">
              <thead>
                <tr>
                  <th>Nº Projeto</th>
                  <th>Projeto</th>
                  <th>Unidade</th>
                  <th>Complexidade</th>
                  <th>Início Previsto</th>
                  <th>SLA</th>
                  <th>Final Planejado</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {paginated.length === 0 ? (
                  <tr>
                    <td
                      colSpan="9"
                      style={{ textAlign: "center", color: "var(--muted)", padding: 32 }}
                    >
                      Nenhum projeto encontrado.
                    </td>
                  </tr>
                ) : (
                  paginated.map((p) => {
                    const complexidade = mapComplexidade(p.complexidade);
                    const sla          = mapSla(p.slaType);
                    const status       = mapStatus(p.status);
                    return (
                      <tr key={p.id}>
                        <td>{p.numero}</td>
                        <td className="project-name">{p.nome}</td>
                        <td>{p.unidade}</td>
                        <td>
                          <span className={`complexity ${complexityClass(complexidade)}`}>
                            {complexidade}
                          </span>
                        </td>
                        <td>{formatDate(p.dataInicio)}</td>
                        <td>
                          <span className={`sla-badge ${sla === "SLA Personalizado" ? "custom" : "standard"}`}>
                            {sla}
                          </span>
                        </td>
                        <td>{formatDate(p.dataFimPrevista)}</td>
                        <td>
                          <span className={`project-status ${statusClass(status)}`}>
                            {status}
                          </span>
                        </td>
                        <td><MoreVertical /></td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          )}
        </div>

        <div className="table-footer">
          <span>
            {filtered.length === 0
              ? "Nenhum projeto encontrado"
              : `Mostrando ${start} a ${end} de ${filtered.length} projeto(s)`}
          </span>
          {totalPages > 1 && (
            <div className="pages">
              <button
                className="page-btn"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft />
              </button>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  className={`page-btn ${currentPage === n ? "active" : ""}`}
                  onClick={() => setPage(n)}
                >
                  {n}
                </button>
              ))}
              {totalPages > 5 && <span>...</span>}
              {totalPages > 5 && (
                <button
                  className={`page-btn ${currentPage === totalPages ? "active" : ""}`}
                  onClick={() => setPage(totalPages)}
                >
                  {totalPages}
                </button>
              )}
              <button
                className="page-btn"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight />
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
