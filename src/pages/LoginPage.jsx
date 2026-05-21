import React from "react";
import "../styles/login.css";

const BuildingIcon = () => <svg viewBox="0 0 24 24"><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01M12 6h.01M12 10h.01M12 14h.01"/></svg>;
const CraneIcon = () => <svg viewBox="0 0 24 24"><path d="M4 22V8l8-4 8 4M12 4v18M3 8h18M8 22h8M7 12h2M15 12h2"/></svg>;
const MoneyIcon = () => <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 6v12"/></svg>;
const FileIcon = () => <svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>;
const ChartIcon = () => <svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="6"/><rect x="12" y="8" width="3" height="10"/><rect x="17" y="5" width="3" height="13"/></svg>;
const UserIcon = () => <svg className="input-icon" viewBox="0 0 24 24"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="7" r="4"/></svg>;
const LockIcon = () => <svg className="input-icon" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>;
const EyeIcon = () => <svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>;
const ShieldIcon = () => <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="M9 12l2 2 4-4"/></svg>;
const MiniLockIcon = () => <svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>;

const features = [
  ["Planejamento", "Estratégia e controle de projetos", <BuildingIcon />],
  ["Execução", "Acompanhamento físico e prazos", <CraneIcon />],
  ["Financeiro", "Medições, notas fiscais e desembolsos", <MoneyIcon />],
  ["Documentos", "Centralização e governança documental", <FileIcon />],
  ["Indicadores", "Dashboards e visão gerencial", <ChartIcon />],
];

export default function LoginPage({ onLogin }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    if (onLogin) onLogin();
  };

  return (
    <main className="login-shell">
      <section className="brand-panel" aria-label="Gestão Integrada de Obras">
        <img className="brand-logo" src="/assets/logo-sirio-white.png" alt="Sírio-Libanês" />

        <div className="brand-content">
          <h1>Gestão Integrada <span>de Obras</span></h1>
          <p>Plataforma de gestão física, financeira e documental de obras corporativas.</p>
          <div className="brand-rule" />

          <div className="feature-list">
            {features.map(([title, text, icon]) => (
              <div className="feature-item" key={title}>
                <span className="feature-icon">{icon}</span>
                <span><strong>{title}</strong><small>{text}</small></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="login-panel" aria-label="Acesso ao sistema">
        <form className="login-card" onSubmit={handleSubmit}>
          <div className="card-logo-wrap">
            <img className="card-logo" src="/assets/logo-symbol-clean-blue.png" alt="Sírio-Libanês" />
          </div>

          <h2>Acesso ao sistema</h2>
          <p className="login-subtitle">Informe suas credenciais para acessar</p>

          <label className="field">
            <span>Usuário</span>
            <div className="input-wrap">
              <UserIcon />
              <input type="text" placeholder="Digite seu usuário" />
            </div>
          </label>

          <label className="field">
            <span>Senha</span>
            <div className="input-wrap">
              <LockIcon />
              <input type="password" placeholder="Digite sua senha" />
              <button className="eye-button" type="button" aria-label="Mostrar senha"><EyeIcon /></button>
            </div>
          </label>

          <div className="form-options">
            <label className="remember"><input type="checkbox" /> <span>Lembrar meu acesso</span></label>
            <a href="#">Esqueci minha senha</a>
          </div>

          <button className="primary-button" type="submit">Entrar</button>
          <div className="divider"><span>ou</span></div>
          <button className="sso-button" type="button"><ShieldIcon /> Entrar com SSO Corporativo</button>
        </form>

        <p className="security-note"><strong><MiniLockIcon /> Acesso restrito e monitorado</strong>Sistema exclusivo para colaboradores e parceiros autorizados.</p>
      </section>
    </main>
  );
}
