import React from "react";
import { Search, SlidersHorizontal, MoreVertical, ChevronLeft, ChevronRight } from "lucide-react";

const rows = [
  { num: "PRJ-001", projeto: "Ampliação Ultrassom",    unidade: "Hospital Itaim",      marco: "Aprovação do Projeto Executivo", area: "Engenharia",   prevista: "28/02/2025", realizada: "05/03/2025", status: "warn", desvio: "+5d"  },
  { num: "PRJ-001", projeto: "Ampliação Ultrassom",    unidade: "Hospital Itaim",      marco: "Licença Regulatória ANVISA",    area: "Jurídico",     prevista: "31/03/2025", realizada: "31/03/2025", status: "ok",   desvio: "0d"   },
  { num: "PRJ-001", projeto: "Ampliação Ultrassom",    unidade: "Hospital Itaim",      marco: "Início das Obras",              area: "Construção",   prevista: "01/04/2025", realizada: "03/04/2025", status: "warn", desvio: "+2d"  },
  { num: "PRJ-002", projeto: "Reforma CTI Adulto",     unidade: "Unidade Paulista",    marco: "Aprovação do Projeto Executivo", area: "Engenharia",  prevista: "15/04/2025", realizada: "15/04/2025", status: "ok",   desvio: "0d"   },
  { num: "PRJ-002", projeto: "Reforma CTI Adulto",     unidade: "Unidade Paulista",    marco: "Emissão do Alvará de Obra",     area: "Jurídico",     prevista: "30/04/2025", realizada: "—",          status: "warn", desvio: "+14d" },
  { num: "PRJ-003", projeto: "Subestação Elétrica B",  unidade: "Centro Diagnósticos", marco: "Aprovação Concessionária",      area: "Engenharia",   prevista: "15/01/2025", realizada: "10/02/2025", status: "late", desvio: "+26d" },
  { num: "PRJ-003", projeto: "Subestação Elétrica B",  unidade: "Centro Diagnósticos", marco: "Chegada dos Equipamentos",      area: "Compras",      prevista: "28/02/2025", realizada: "28/02/2025", status: "ok",   desvio: "0d"   },
];

export default function MarcosTab() {
  return (
    <div className="card table-card">
      <div className="table-head">
        <h2>Marcos do Projeto</h2>
        <div className="tools">
          <label className="search"><Search /><input placeholder="Buscar marco..." /></label>
          <button className="btn-filter"><SlidersHorizontal />Filtros</button>
        </div>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>Nº Projeto</th>
            <th>Projeto</th>
            <th>Unidade</th>
            <th>Marco</th>
            <th>Área Responsável</th>
            <th>Data Prevista</th>
            <th>Data Realizada</th>
            <th>Status</th>
            <th>Desvio</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>{r.num}</td>
              <td>{r.projeto}</td>
              <td>{r.unidade}</td>
              <td style={{ fontWeight: 500 }}>{r.marco}</td>
              <td>{r.area}</td>
              <td>{r.prevista}</td>
              <td>{r.realizada}</td>
              <td><span className={`status ${r.status}`}>{r.status === "ok" ? "Concluído" : r.status === "warn" ? "Atenção" : "Atrasado"}</span></td>
              <td style={{ color: r.desvio.startsWith("+") ? "var(--red)" : r.desvio === "0d" ? "var(--green)" : "var(--text)" }}>{r.desvio}</td>
              <td><MoreVertical /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="table-footer">
        <span>Mostrando 1 a 7 de 37 marcos</span>
        <div className="pages">
          <button className="page-btn"><ChevronLeft /></button>
          <button className="page-btn active">1</button>
          <button className="page-btn">2</button>
          <button className="page-btn">3</button>
          <span>...</span>
          <button className="page-btn">8</button>
          <button className="page-btn"><ChevronRight /></button>
        </div>
      </div>
    </div>
  );
}
