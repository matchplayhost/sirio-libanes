import React, { useState } from "react";
import { ChevronRight, Search, SlidersHorizontal, MoreVertical, ChevronLeft } from "lucide-react";

const projetos = [
  {
    id: "PRJ-001",
    nome: "Ampliação Ultrassom",
    unidade: "Hospital Itaim",
    faseAtual: "Obras",
    status: "warn", statusLabel: "Atenção",
    inicioPlanejado: "10/01/2025", fimPlanejado: "30/07/2025",
    avanco: 62, responsavel: "Marcos Costa",
    etapas: [
      { etapa: "Projetos",     area: "Engenharia",  inicio: "10/01/2025", fim: "28/02/2025", sla: "49d", status: "ok",   label: "Concluído",    avanco: 100 },
      { etapa: "Regulatórios", area: "Jurídico",    inicio: "01/02/2025", fim: "31/03/2025", sla: "58d", status: "ok",   label: "Concluído",    avanco: 100 },
      { etapa: "Suprimentos",  area: "Compras",     inicio: "01/03/2025", fim: "30/04/2025", sla: "60d", status: "warn", label: "Em andamento", avanco: 80  },
      { etapa: "Obras",        area: "Construção",  inicio: "01/04/2025", fim: "30/06/2025", sla: "90d", status: "warn", label: "Em andamento", avanco: 45  },
      { etapa: "Instalações",  area: "Instalações", inicio: "15/05/2025", fim: "15/07/2025", sla: "61d", status: "warn", label: "Não iniciado", avanco: 0   },
      { etapa: "TI",           area: "Tecnologia",  inicio: "01/06/2025", fim: "30/07/2025", sla: "59d", status: "warn", label: "Não iniciado", avanco: 0   },
      { etapa: "Checklist",    area: "Qualidade",   inicio: "01/07/2025", fim: "15/07/2025", sla: "14d", status: "warn", label: "Não iniciado", avanco: 0   },
      { etapa: "Entrega",      area: "Gerência",    inicio: "16/07/2025", fim: "30/07/2025", sla: "14d", status: "warn", label: "Não iniciado", avanco: 0   },
    ],
  },
  {
    id: "PRJ-002",
    nome: "Reforma CTI Adulto",
    unidade: "Unidade Paulista",
    faseAtual: "Projetos",
    status: "ok", statusLabel: "No prazo",
    inicioPlanejado: "15/02/2025", fimPlanejado: "30/09/2025",
    avanco: 38, responsavel: "Ana Souza",
    etapas: [
      { etapa: "Projetos",     area: "Engenharia",  inicio: "15/02/2025", fim: "15/04/2025", sla: "58d", status: "ok",   label: "Concluído",    avanco: 100 },
      { etapa: "Regulatórios", area: "Jurídico",    inicio: "01/03/2025", fim: "30/05/2025", sla: "90d", status: "warn", label: "Em andamento", avanco: 60  },
      { etapa: "Suprimentos",  area: "Compras",     inicio: "01/04/2025", fim: "31/05/2025", sla: "60d", status: "warn", label: "Em andamento", avanco: 40  },
      { etapa: "Obras",        area: "Construção",  inicio: "01/06/2025", fim: "31/08/2025", sla: "91d", status: "warn", label: "Não iniciado", avanco: 0   },
      { etapa: "Instalações",  area: "Instalações", inicio: "01/08/2025", fim: "15/09/2025", sla: "45d", status: "warn", label: "Não iniciado", avanco: 0   },
      { etapa: "TI",           area: "Tecnologia",  inicio: "01/09/2025", fim: "30/09/2025", sla: "29d", status: "warn", label: "Não iniciado", avanco: 0   },
      { etapa: "Checklist",    area: "Qualidade",   inicio: "20/09/2025", fim: "28/09/2025", sla: "8d",  status: "warn", label: "Não iniciado", avanco: 0   },
      { etapa: "Entrega",      area: "Gerência",    inicio: "29/09/2025", fim: "30/09/2025", sla: "1d",  status: "warn", label: "Não iniciado", avanco: 0   },
    ],
  },
  {
    id: "PRJ-003",
    nome: "Subestação Elétrica B",
    unidade: "Centro de Diagnósticos",
    faseAtual: "Obras",
    status: "late", statusLabel: "Atrasado",
    inicioPlanejado: "01/11/2024", fimPlanejado: "30/06/2025",
    avanco: 33, responsavel: "Bruno Lima",
    etapas: [
      { etapa: "Projetos",     area: "Engenharia",  inicio: "01/11/2024", fim: "31/12/2024", sla: "60d", status: "ok",   label: "Concluído",    avanco: 100 },
      { etapa: "Regulatórios", area: "Jurídico",    inicio: "01/12/2024", fim: "28/02/2025", sla: "89d", status: "late", label: "Atrasado",     avanco: 70  },
      { etapa: "Suprimentos",  area: "Compras",     inicio: "01/01/2025", fim: "28/02/2025", sla: "58d", status: "ok",   label: "Concluído",    avanco: 100 },
      { etapa: "Obras",        area: "Construção",  inicio: "01/03/2025", fim: "31/05/2025", sla: "91d", status: "late", label: "Atrasado",     avanco: 33  },
      { etapa: "Instalações",  area: "Instalações", inicio: "01/05/2025", fim: "20/06/2025", sla: "50d", status: "warn", label: "Não iniciado", avanco: 0   },
      { etapa: "TI",           area: "Tecnologia",  inicio: "15/06/2025", fim: "30/06/2025", sla: "15d", status: "warn", label: "Não iniciado", avanco: 0   },
      { etapa: "Checklist",    area: "Qualidade",   inicio: "28/06/2025", fim: "30/06/2025", sla: "2d",  status: "warn", label: "Não iniciado", avanco: 0   },
      { etapa: "Entrega",      area: "Gerência",    inicio: "30/06/2025", fim: "30/06/2025", sla: "0d",  status: "warn", label: "Não iniciado", avanco: 0   },
    ],
  },
];

const subRowStyle = { background: "#f4f6fb" };
const subTextStyle = { color: "var(--text-secondary)", fontSize: 13 };

export default function CronogramaMacroTab() {
  const [expanded, setExpanded] = useState({});
  const toggle = (id) => setExpanded(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="card table-card">
      <div className="table-head">
        <h2>Cronograma Macro por Projeto</h2>
        <div className="tools">
          <label className="search"><Search /><input placeholder="Buscar projeto..." /></label>
          <button className="btn-filter"><SlidersHorizontal />Filtros</button>
        </div>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th style={{ width: 32 }}></th>
            <th>Nº Projeto</th>
            <th>Projeto</th>
            <th>Unidade</th>
            <th>Fase Atual</th>
            <th>Status</th>
            <th>Início Planejado</th>
            <th>Fim Planejado</th>
            <th>% Avanço</th>
            <th>Responsável</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {projetos.map((proj) => (
            <React.Fragment key={proj.id}>
              <tr style={{ cursor: "pointer" }} onClick={() => toggle(proj.id)}>
                <td>
                  <ChevronRight size={16} style={{
                    transform: expanded[proj.id] ? "rotate(90deg)" : "rotate(0deg)",
                    transition: "transform 0.2s",
                    display: "block",
                  }} />
                </td>
                <td>{proj.id}</td>
                <td style={{ fontWeight: 500 }}>{proj.nome}</td>
                <td>{proj.unidade}</td>
                <td>{proj.faseAtual}</td>
                <td><span className={`status ${proj.status}`}>{proj.statusLabel}</span></td>
                <td>{proj.inicioPlanejado}</td>
                <td>{proj.fimPlanejado}</td>
                <td>
                  <div className="mini-progress">
                    <span className="mini-track"><span className="mini-fill" style={{ width: `${proj.avanco}%` }} /></span>
                    {proj.avanco}%
                  </div>
                </td>
                <td>{proj.responsavel}</td>
                <td><MoreVertical size={16} /></td>
              </tr>
              {expanded[proj.id] && proj.etapas.map((etapa) => (
                <tr key={`${proj.id}-${etapa.etapa}`} style={subRowStyle}>
                  <td></td>
                  <td></td>
                  <td style={{ ...subTextStyle, paddingLeft: 28 }}>↳ {etapa.etapa}</td>
                  <td style={subTextStyle}>{etapa.area}</td>
                  <td></td>
                  <td><span className={`status ${etapa.status}`}>{etapa.label}</span></td>
                  <td style={subTextStyle}>{etapa.inicio}</td>
                  <td style={subTextStyle}>{etapa.fim}</td>
                  <td>
                    <div className="mini-progress">
                      <span className="mini-track"><span className="mini-fill" style={{ width: `${etapa.avanco}%` }} /></span>
                      {etapa.avanco}%
                    </div>
                  </td>
                  <td style={subTextStyle}>{etapa.sla}</td>
                  <td></td>
                </tr>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>
      <div className="table-footer">
        <span>Mostrando 1 a 3 de 24 projetos</span>
        <div className="pages">
          <button className="page-btn"><ChevronLeft /></button>
          <button className="page-btn active">1</button>
          <button className="page-btn">2</button>
          <button className="page-btn">3</button>
          <span>...</span>
          <button className="page-btn">5</button>
          <button className="page-btn"><ChevronRight /></button>
        </div>
      </div>
    </div>
  );
}
