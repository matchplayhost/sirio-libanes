import React, { useState, useEffect } from "react";
import { Info } from "lucide-react";
import { useCreateProjeto } from "../../hooks/usePlanejamento";
import { useUsers } from "../../hooks/useUsers";

const fieldLabelStyle = {
  display: "block",
  fontSize: 13,
  fontWeight: 700,
  color: "var(--muted)",
  marginBottom: 6,
};

const fieldControlStyle = {
  width: "100%",
  height: 40,
  border: "1px solid #d8e2ee",
  borderRadius: 6,
  padding: "0 12px",
  fontSize: 14,
  color: "#0f172a",
  background: "#fff",
};

const FORM_INITIAL = {
  nome: "",
  unidade: "",
  centroCusto: "",
  capexClass: "",
  glpi: "",
  complexidade: "",
  slaType: "PADRAO",
};

export default function NovoProjetoTab() {
  const [form, setForm] = useState(FORM_INITIAL);
  const { mutate: createProjeto, isPending, isSuccess, error, reset } = useCreateProjeto();
  const { data: users = [] } = useUsers();

  // Reseta o formulário 2s após salvar com sucesso
  useEffect(() => {
    if (!isSuccess) return;
    const t = setTimeout(() => { setForm(FORM_INITIAL); reset(); }, 2000);
    return () => clearTimeout(t);
  }, [isSuccess, reset]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Usa primeiro PLANEJADOR encontrado como criador (temporário até auth)
    const criador = users.find((u) => u.role === "PLANEJADOR") ?? users[0];
    if (!criador) return;

    createProjeto({
      nome:        form.nome,
      unidade:     form.unidade,
      centroCusto: form.centroCusto,
      capexClass:  form.capexClass,
      glpi:        form.glpi || undefined,
      complexidade: form.complexidade,
      slaType:     form.slaType,
      criadoPorId: criador.id,
    });
  }

  function handleCancel() {
    setForm(FORM_INITIAL);
    reset();
  }

  const btnLabel    = isPending ? "Salvando..." : isSuccess ? "Projeto criado!" : "Salvar Projeto";
  const btnDisabled = isPending || users.length === 0;

  return (
    <div className="card panel">
      <div className="panel-head"><h2>Cadastrar Novo Projeto</h2></div>
      <form onSubmit={handleSubmit}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 16 }}>

          <div>
            <label style={fieldLabelStyle}>Nº Projeto / PEP</label>
            <input
              placeholder="Gerado automaticamente pelo sistema"
              style={{ ...fieldControlStyle, background: "#f8fafc", color: "var(--muted)" }}
              disabled
            />
          </div>

          <div>
            <label style={fieldLabelStyle}>Nome do Projeto</label>
            <input
              name="nome"
              value={form.nome}
              onChange={handleChange}
              placeholder="Ex: Ampliação CTI Adulto"
              style={fieldControlStyle}
              required
            />
          </div>

          <div>
            <label style={fieldLabelStyle}>Unidade</label>
            <input
              name="unidade"
              value={form.unidade}
              onChange={handleChange}
              placeholder="Ex: Hospital Itaim"
              style={fieldControlStyle}
              required
            />
          </div>

          <div>
            <label style={fieldLabelStyle}>Centro de Custo</label>
            <input
              name="centroCusto"
              value={form.centroCusto}
              onChange={handleChange}
              placeholder="Ex: CC-ITAIM-02"
              style={fieldControlStyle}
              required
            />
          </div>

          <div>
            <label style={fieldLabelStyle}>Classificação CAPEX</label>
            <input
              name="capexClass"
              value={form.capexClass}
              onChange={handleChange}
              placeholder="Ex: Obra Civil"
              style={fieldControlStyle}
              required
            />
          </div>

          <div>
            <label style={fieldLabelStyle}>Abertura GLPI</label>
            <input
              name="glpi"
              value={form.glpi}
              onChange={handleChange}
              placeholder="Ex: GLPI-2025-001"
              style={fieldControlStyle}
            />
          </div>

          <div>
            <label style={fieldLabelStyle}>Complexidade</label>
            <select
              name="complexidade"
              value={form.complexidade}
              onChange={handleChange}
              style={fieldControlStyle}
              required
            >
              <option value="" disabled>Selecione a complexidade</option>
              <option value="ALTA">Alta</option>
              <option value="MEDIA">Média</option>
              <option value="BAIXA">Baixa</option>
            </select>
          </div>

          <div>
            <label style={fieldLabelStyle}>Tipo de SLA</label>
            <select
              name="slaType"
              value={form.slaType}
              onChange={handleChange}
              style={fieldControlStyle}
            >
              <option value="PADRAO">SLA Padrão</option>
              <option value="PERSONALIZADO">SLA Personalizado</option>
            </select>
          </div>

        </div>

        {error && (
          <div style={{ marginTop: 12, padding: "10px 14px", background: "#fff0f0", border: "1px solid #fca5a5", borderRadius: 8, fontSize: 13, color: "#dc2626" }}>
            {error.response?.data?.error || "Erro ao salvar projeto. Verifique os dados e tente novamente."}
          </div>
        )}

        <div style={{ marginTop: 20, padding: 16, border: "1px solid #d8e2ee", borderRadius: 8, background: "#f8fbff", display: "flex", gap: 12 }}>
          <Info size={18} color="#2563eb" />
          <div style={{ fontSize: 14, color: "#475569" }}>
            A data de início será automaticamente definida pela data de cadastro do projeto. As equipes de Obras, Projetos e Regulatórios definirão as etapas e SLAs conforme a complexidade e o tipo de SLA selecionado.
          </div>
        </div>

        <div style={{ marginTop: 24, display: "flex", gap: 12 }}>
          <button
            type="submit"
            className="btn-primary"
            disabled={btnDisabled}
            style={isSuccess ? { background: "#27b878" } : undefined}
          >
            {btnLabel}
          </button>
          <button type="button" className="btn-filter" onClick={handleCancel}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
