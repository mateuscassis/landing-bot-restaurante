import React, { useEffect, useMemo, useState } from "react";
import "./admin.css";
import { createClient } from "@supabase/supabase-js";
import { BarChart3, Kanban, LogOut, Search, Trash2, Users } from "lucide-react";

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || "").trim();
const supabaseKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || "").trim();
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;
const stages = ["Novo lead", "Contato realizado", "Qualificado", "Reunião agendada", "Proposta enviada", "Em negociação", "Fechado", "Perdido"];

export default function AdminApp() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [view, setView] = useState("dashboard");

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setLoading(false); });
    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => setSession(nextSession));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session || !supabase) return;
    supabase.from("leads").select("*").order("created_at", { ascending: false }).then(({ data, error: loadError }) => {
      if (loadError) setError("Seu usuário não possui acesso ao CRM ou as políticas ainda não foram configuradas.");
      else setLeads(data || []);
    });
  }, [session]);

  const login = async (event) => {
    event.preventDefault();
    setError("");
    if (!supabase) { setError("Configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY."); return; }
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
    if (authError) setError("E-mail ou senha inválidos.");
  };

  const logout = async () => { await supabase?.auth.signOut(); setSession(null); };

  const updateStatus = async (lead, status) => {
    const { error: updateError } = await supabase.from("leads").update({ status, updated_at: new Date().toISOString() }).eq("id", lead.id);
    if (!updateError) setLeads((current) => current.map((item) => item.id === lead.id ? { ...item, status } : item));
  };

  const deleteLead = async (lead) => {
    if (!window.confirm(`Excluir o lead de ${lead.company_name}? Esta ação não pode ser desfeita.`)) return;
    setError("");
    const { error: deleteError } = await supabase.from("leads").delete().eq("id", lead.id);
    if (deleteError) {
      setError("Não foi possível excluir o lead. Verifique as permissões e tente novamente.");
      return;
    }
    setLeads((current) => current.filter((item) => item.id !== lead.id));
  };

  const filtered = useMemo(() => {
    const term = search.toLowerCase();
    return leads.filter((lead) => [lead.name, lead.company_name, lead.phone, lead.email, lead.business_segment, lead.service_interest, lead.budget_range].some((value) => String(value || "").toLowerCase().includes(term)));
  }, [leads, search]);

  if (loading) return <div className="admin-login"><p>Carregando painel...</p></div>;
  if (!session) return (
    <main className="admin-login">
      <form onSubmit={login}>
        <div className="admin-logo">MCA <span>TECH</span></div>
        <h1>Acesso administrativo</h1>
        <label>E-mail<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
        <label>Senha<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
        {error && <p className="admin-error">{error}</p>}
        <button type="submit">Entrar</button>
      </form>
    </main>
  );

  const hot = leads.filter((lead) => lead.qualification === "quente").length;
  const proposals = leads.filter((lead) => lead.status === "Proposta enviada" || lead.status === "Em negociação").length;
  const won = leads.filter((lead) => lead.status === "Fechado").length;

  return (
    <main className="admin-shell">
      <aside>
        <div className="admin-logo">MCA <span>TECH</span></div>
        <button className={view === "dashboard" ? "active" : ""} onClick={() => setView("dashboard")}><BarChart3 size={18} />Dashboard</button>
        <button className={view === "leads" ? "active" : ""} onClick={() => setView("leads")}><Users size={18} />Leads</button>
        <button className={view === "pipeline" ? "active" : ""} onClick={() => setView("pipeline")}><Kanban size={18} />Pipeline</button>
        <button className="admin-logout" onClick={logout}><LogOut size={18} />Sair</button>
      </aside>
      <section className="admin-main">
        <header><div><span>Painel comercial</span><h1>{view === "dashboard" ? "Visão geral" : view === "leads" ? "Leads" : "Pipeline"}</h1></div><label className="admin-search"><Search size={16} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar lead" /></label></header>
        {error && <p className="admin-error">{error}</p>}
        {view === "dashboard" && <div className="admin-kpis"><article><span>Total de leads</span><strong>{leads.length}</strong></article><article><span>Leads quentes</span><strong>{hot}</strong></article><article><span>Em proposta</span><strong>{proposals}</strong></article><article><span>Fechados</span><strong>{won}</strong></article></div>}
        {(view === "dashboard" || view === "leads") && <div className="admin-table-wrap"><table><thead><tr><th>Empresa</th><th>Responsável</th><th>Segmento</th><th>Solução</th><th>Investimento</th><th>Prazo</th><th>Origem / campanha</th><th>Classificação</th><th>Status</th><th>Score</th><th>Ações</th></tr></thead><tbody>{filtered.map((lead) => <tr key={lead.id}><td>{lead.company_name}<details className="lead-details"><summary>Respostas</summary><dl><dt>Cargo</dt><dd>{lead.role || "—"}</dd><dt>E-mail</dt><dd>{lead.email || "—"}</dd><dt>Usuários</dt><dd>{lead.estimated_users || "—"}</dd><dt>Problema</dt><dd>{lead.problem_description || "—"}</dd><dt>Processo atual</dt><dd>{lead.current_process || "—"}</dd><dt>Sistema existente</dt><dd>{lead.existing_system || "—"}</dd></dl></details></td><td>{lead.name}<small>{lead.phone}{lead.email && <>{lead.phone ? " · " : ""}{lead.email}</>}</small></td><td>{lead.business_segment}</td><td>{lead.service_interest || "—"}</td><td>{lead.budget_range || "—"}</td><td>{lead.expected_timeline || "—"}</td><td>{lead.utm_campaign || lead.utm_source ? <>{lead.utm_campaign || lead.utm_source}<small>{[lead.utm_source, lead.utm_medium, lead.utm_content].filter(Boolean).join(" / ")}</small></> : lead.fbclid ? "Meta Ads (fbclid)" : lead.source || "—"}</td><td><b className={`qualification ${lead.qualification}`}>{lead.qualification}</b></td><td><select value={lead.status} onChange={(e) => updateStatus(lead, e.target.value)}>{stages.map((stage) => <option key={stage}>{stage}</option>)}</select></td><td>{lead.score}</td><td><button type="button" className="admin-delete" onClick={() => deleteLead(lead)} aria-label={`Excluir lead de ${lead.company_name}`} title="Excluir lead"><Trash2 size={16} /><span>Excluir</span></button></td></tr>)}</tbody></table>{!filtered.length && <p className="admin-empty">Nenhum lead encontrado.</p>}</div>}
        {view === "pipeline" && <div className="kanban">{stages.map((stage) => <section key={stage}><h2>{stage}<span>{leads.filter((lead) => lead.status === stage).length}</span></h2>{leads.filter((lead) => lead.status === stage).map((lead) => <article key={lead.id}><strong>{lead.company_name}</strong><p>{lead.name}</p><button onClick={() => { const index = stages.indexOf(stage); if (index < stages.length - 1) updateStatus(lead, stages[index + 1]); }}>Avançar</button></article>)}</section>)}</div>}
      </section>
    </main>
  );
}
