import React from "react";
import { Search, SlidersHorizontal, MoreVertical, ChevronLeft, ChevronRight } from "lucide-react";

const sev = (prob, imp) => {
  const score = { Alta: 3, Média: 2, Baixa: 1 };
  const v = score[prob] * score[imp];
  if (v >= 6) return ["late",  "Crítico"];
  if (v >= 3) return ["warn",  "Moderado"];
  return              ["ok",   "Baixo"];
};

const rows = [
  { num: "PRJ-001", projeto: "Ampliação Ultrassom",   unidade: "Hospital Itaim",      risco: "Atraso na aprovação regulatória ANVISA",  area: "Jurídico",     prob: "Alta",  imp: "Alto",  plano: "Contato direto com ANVISA",         status: "warn" },
  { num: "PRJ-001", projeto: "Ampliação Ultrassom",   unidade: "Hospital Itaim",      risco: "Desabastecimento de equipamentos",         area: "Compras",      prob: "Média", imp: "Alto",  plano: "Estoque de segurança pré-acordado",  status: "warn" },
  { num: "PRJ-002", projeto: "Reforma CTI Adulto",    unidade: "Unidade Paulista",    risco: "Interferência com operações hospitalares", area: "Construção",   prob: "Alta",  imp: "Alto",  plano: "Segregação de área e horário restrito", status: "ok" },
  { num: "PRJ-002", projeto: "Reforma CTI Adulto",    unidade: "Unidade Paulista",    risco: "Atraso na emissão do alvará",              area: "Jurídico",     prob: "Média", imp: "Médio", plano: "Protocolo antecipado na prefeitura", status: "warn" },
  { num: "PRJ-003", projeto: "Subestação Elétrica B", unidade: "Centro Diagnósticos", risco: "Não conformidade com concessionária",     area: "Engenharia",   prob: "Alta",  imp: "Alto",  plano: "Reunião técnica semanal com ENEL",   status: "late" },
  { num: "PRJ-003", projeto: "Subestação Elétrica B", unidade: "Centro Diagnósticos", risco: "Atraso na entrega de transformadores",    area: "Compras",      prob: "Alta",  imp: "Alto",  plano: "Pedido de antecipação ao fornecedor", status: "late" },
  { num: "PRJ-003", projeto: "Subestação Elétrica B", unidade: "Centro Diagnósticos", risco: "Variação cambial em equipamentos",        area: "Financeiro",   prob: "Baixa", imp: "Médio", plano: "Hedge contratado com o banco",       status: "ok"   },
];

export default function RiscosTab() {
  return (
    <div className="card table-card">
      <div className="table-head">
        <h2>Riscos dos Projetos</h2>
        <div className="tools">
          <label className="search"><Search /><input placeholder="Buscar risco..." /></label>
          <button className="btn-filter"><SlidersHorizontal />Filtros</button>
        </div>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>Nº Projeto</th>
            <th>Projeto</th>
            <th>Unidade</th>
            <th>Risco</th>
            <th>Área Responsável</th>
            <th>Probabilidade</th>
            <th>Impacto</th>
            <th>Severidade</th>
            <th>Plano de Ação</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            const [sevCls, sevLabel] = sev(r.prob, r.imp);
            return (
              <tr key={i}>
                <td>{r.num}</td>
                <td>{r.projeto}</td>
                <td>{r.unidade}</td>
                <td style={{ fontWeight: 500 }}>{r.risco}</td>
                <td>{r.area}</td>
                <td><span className={`status ${r.prob === "Alta" ? "late" : r.prob === "Média" ? "warn" : "ok"}`}>{r.prob}</span></td>
                <td><span className={`status ${r.imp  === "Alto" ? "late" : r.imp  === "Médio" ? "warn" : "ok"}`}>{r.imp}</span></td>
                <td><span className={`status ${sevCls}`}>{sevLabel}</span></td>
                <td style={{ maxWidth: 220, fontSize: 13 }}>{r.plano}</td>
                <td><span className={`status ${r.status}`}>{r.status === "ok" ? "Mitigado" : r.status === "warn" ? "Em monitoramento" : "Crítico"}</span></td>
                <td><MoreVertical /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="table-footer">
        <span>Mostrando 1 a 7 de 12 riscos</span>
        <div className="pages">
          <button className="page-btn"><ChevronLeft /></button>
          <button className="page-btn active">1</button>
          <button className="page-btn">2</button>
          <button className="page-btn"><ChevronRight /></button>
        </div>
      </div>
    </div>
  );
}
