import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight, BarChart3, Bot, BriefcaseBusiness, CalendarDays,
  Check, ChevronDown, Code2, Database, Menu, ShieldCheck, Smartphone,
  Users, X, Zap
} from "lucide-react";
import {
  captureCampaignAttribution, hasMarketingConsent, persistConsent, readConsent,
  syncMetaPixel, trackContact, trackFormStart, trackLead, trackViewContent,
} from "./lib/tracking";

const solutions = [
  { name: "MCA Gestão", icon: BriefcaseBusiness, text: "Controle vendas, estoque, finanças, clientes e indicadores em um único sistema.", tags: ["Vendas", "Estoque", "Relatórios"] },
  { name: "MCA Agenda", icon: CalendarDays, text: "Organize profissionais, horários, clientes e lembretes para reduzir faltas.", tags: ["Agendamentos", "Clientes", "Lembretes"] },
  { name: "MCA Atendimento", icon: Bot, text: "Automatize demandas com chatbots, inteligência artificial e integração com WhatsApp.", tags: ["Chatbots", "IA", "Integrações"] },
  { name: "MCA Analytics", icon: BarChart3, text: "Transforme dados operacionais em dashboards claros para decisões mais rápidas.", tags: ["Dashboards", "BI", "Indicadores"] },
  { name: "MCA Automação", icon: Zap, text: "Elimine tarefas repetitivas e conecte ferramentas que hoje trabalham separadamente.", tags: ["Integrações", "Fluxos", "Processos"] },
  { name: "MCA Custom", icon: Code2, text: "Desenvolvemos plataformas e aplicações exclusivas para a realidade da sua empresa.", tags: ["Web", "Portais", "Sob medida"] },
];

const segments = [
  { title: "Oficinas mecânicas", items: ["Ordens de serviço", "Cadastro de veículos", "Orçamentos", "Controle financeiro"] },
  { title: "Comércios e lojas", items: ["Estoque", "Vendas", "Clientes", "Indicadores"] },
  { title: "Prestadores de serviços", items: ["Demandas", "Orçamentos", "Agendamentos", "Operação"] },
  { title: "Clínicas e assistências", items: ["Atendimento", "Histórico", "Fila", "Lembretes"] },
];

const faqs = [
  ["Quanto custa desenvolver um sistema?", "O investimento depende da complexidade, das funcionalidades, das integrações e do prazo. Cada proposta é dimensionada após o diagnóstico."],
  ["Quanto tempo demora?", "O prazo varia conforme o escopo. Definimos etapas, entregas e validações antes do desenvolvimento."],
  ["Vocês desenvolvem sistemas personalizados?", "Sim. A solução pode ser projetada especialmente para os processos da sua empresa."],
  ["É possível integrar sistemas existentes?", "Quando tecnicamente viável, avaliamos integrações com ferramentas e plataformas já utilizadas pela empresa."],
  ["Existe suporte após a entrega?", "Suporte e manutenção podem ser definidos conforme a contratação e as necessidades da operação."],
  ["Atendem outras cidades?", "Sim. O atendimento é remoto em todo o Brasil, com atuação em São Carlos — SP."],
  ["Como funciona a contratação?", "Primeiro fazemos o diagnóstico, depois planejamos o escopo e apresentamos proposta com etapas e investimento."],
  ["Preciso ter conhecimento técnico?", "Não. A equipe acompanha a descoberta das necessidades e explica as decisões em linguagem acessível."],
];

function Logo({ inverse = false }) {
  return (
    <a className={`brand ${inverse ? "brand-inverse" : ""}`} href="#inicio" aria-label="MCA TECH — início">
      <span className="brand-mark">MCA</span>
      <span className="brand-sub">TECH</span>
    </a>
  );
}

function Header({ onQuote }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  const links = [["Início", "inicio"], ["Soluções", "solucoes"], ["Segmentos", "segmentos"], ["Como funciona", "metodologia"], ["Sobre", "sobre"]];
  return (
    <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
      <div className="container nav">
        <Logo />
        <nav className={open ? "nav-links nav-open" : "nav-links"} aria-label="Navegação principal">
          {links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
          <button className="nav-quote" onClick={() => { setOpen(false); onQuote(); }}>Solicitar proposta</button>
        </nav>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label={open ? "Fechar menu" : "Abrir menu"}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}

function InterfacePreview() {
  return (
    <div className="interface-preview" aria-label="Interface conceitual ilustrativa">
      <div className="preview-top">
        <div className="preview-brand"><span /><strong>MCA</strong></div>
        <div className="preview-avatar">MC</div>
      </div>
      <div className="preview-body">
        <aside><i /><i /><i /><i /><i /></aside>
        <main>
          <div className="preview-heading"><div><span>Visão geral</span><strong>Operação mensal</strong></div><b>+12,4%</b></div>
          <div className="preview-kpis">
            <article><span>Receita</span><strong>R$ 84.2k</strong><small>▲ 8,2%</small></article>
            <article><span>Pedidos</span><strong>1.284</strong><small>▲ 5,7%</small></article>
            <article><span>Concluídos</span><strong>94%</strong><small>▲ 3,1%</small></article>
          </div>
          <div className="preview-grid">
            <section>
              <div className="preview-title">Desempenho <span>Últimos 6 meses</span></div>
              <div className="chart-bars">{[42, 58, 46, 72, 64, 88].map((h, i) => <b key={i} style={{ height: `${h}%` }} />)}</div>
            </section>
            <section>
              <div className="preview-title">Processos</div>
              <div className="process"><span><i />Faturamento</span><strong>92%</strong></div>
              <div className="process"><span><i />Atendimentos</span><strong>78%</strong></div>
              <div className="process"><span><i />Integrações</span><strong>64%</strong></div>
            </section>
          </div>
        </main>
      </div>
      <div className="preview-label">Interface conceitual ilustrativa</div>
    </div>
  );
}

function LeadForm({ initialSolution = "", openNonce = 0, onClose, onOpenPrivacy }) {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const formStarted = useRef(false);
  const [form, setForm] = useState({
    name: "", companyName: "", role: "", segment: "", phone: "", email: "",
    serviceInterest: initialSolution, problemDescription: "", currentProcess: "", existingSystem: "", estimatedUsers: "",
    budgetRange: "", expectedTimeline: "", privacy: false,
  });

  useEffect(() => {
    formStarted.current = false;
    if (openNonce > 0) setForm((current) => ({ ...current, serviceInterest: initialSolution }));
  }, [openNonce, initialSolution]);

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const validateStep = () => {
    setError("");
    if (step === 1) {
      if (!form.name.trim() || !form.companyName.trim() || !form.role || !form.segment || form.phone.replace(/\D/g, "").length < 10) {
        setError("Preencha nome, empresa, cargo, segmento e WhatsApp.");
        return false;
      }
    }
    if (step === 2) {
      if (!form.serviceInterest || !form.problemDescription.trim() || !form.currentProcess.trim()) {
        setError("Informe a solução desejada e descreva o problema e o processo atual.");
        return false;
      }
    }
    return true;
  };
  const next = () => { if (validateStep()) setStep((current) => Math.min(3, current + 1)); };
  const submit = async (event) => {
    event.preventDefault();
    if (!form.budgetRange || !form.expectedTimeline || !form.privacy) {
      setError("Selecione investimento, prazo e confirme a ciência sobre os dados.");
      return;
    }
    setStatus("loading");
    setError("");
    const marketingAllowed = hasMarketingConsent();
    const attribution = marketingAllowed ? captureCampaignAttribution() : {};
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          ...attribution,
          marketingConsent: marketingAllowed,
          landingPage: window.location.pathname,
          source: attribution.utmSource || attribution.fbclid ? "campaign" : "landing_page",
        }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Não foi possível registrar sua solicitação.");
      setStatus("success");
      if (payload.eventId) trackLead(payload.eventId);
    } catch (err) {
      setStatus("idle");
      setError(err.message);
    }
  };

  if (status === "success") {
    return (
      <div className="form-success">
        <span><Check size={28} /></span>
        <h3>Solicitação recebida</h3>
        <p>Obrigado pelo contato. Os próximos passos serão definidos pela equipe da MCA TECH.</p>
        <button className="button button-secondary" onClick={onClose}>Fechar</button>
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={submit} onFocusCapture={() => {
      if (!formStarted.current) {
        formStarted.current = true;
        trackFormStart();
      }
    }}>
      <div className="form-progress"><div style={{ width: `${step * 33.333}%` }} /><span>Etapa {step} de 3</span></div>
      {step === 1 && (
        <div className="form-step">
          <h3>Informações da empresa</h3>
          <div className="form-grid">
            <label>Nome do responsável<input value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Seu nome" /></label>
            <label>Nome da empresa<input value={form.companyName} onChange={(e) => update("companyName", e.target.value)} placeholder="Empresa" /></label>
            <label>Cargo ou função<select value={form.role} onChange={(e) => update("role", e.target.value)}><option value="">Selecione</option><option>Proprietário / sócio</option><option>Diretor / gestor</option><option>Administrador</option><option>Responsável técnico</option><option>Outro</option></select></label>
            <label>Segmento<select value={form.segment} onChange={(e) => update("segment", e.target.value)}><option value="">Selecione</option>{["Oficina mecânica","Assistência técnica","Comércio / loja","Clínica","Barbearia / salão","Prestador de serviços","Restaurante","Distribuidora","Indústria","Outro"].map((v) => <option key={v}>{v}</option>)}</select></label>
            <label>WhatsApp<input value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="(16) 99999-9999" /></label>
            <label>E-mail <small>(opcional)</small><input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="nome@empresa.com.br" /></label>
          </div>
        </div>
      )}
      {step === 2 && (
        <div className="form-step">
          <h3>Necessidade comercial</h3>
          <div className="form-grid">
            <label>Qual solução procura?<select value={form.serviceInterest} onChange={(e) => update("serviceInterest", e.target.value)}><option value="">Selecione</option>{solutions.map((s) => <option key={s.name}>{s.name}</option>)}</select></label>
            <label>Quantas pessoas utilizarão? <small>(opcional)</small><input inputMode="numeric" value={form.estimatedUsers} onChange={(e) => update("estimatedUsers", e.target.value)} placeholder="Ex.: 8" /></label>
            <label className="full">Qual problema precisa resolver?<textarea value={form.problemDescription} onChange={(e) => update("problemDescription", e.target.value)} placeholder="Conte brevemente qual processo ou dificuldade deseja resolver." /></label>
            <label className="full">Como realiza esse processo atualmente?<textarea value={form.currentProcess} onChange={(e) => update("currentProcess", e.target.value)} placeholder="Ex.: planilhas, aplicativos separados, processo manual..." /></label>
            <label className="full">Possui algum sistema em funcionamento?<input value={form.existingSystem} onChange={(e) => update("existingSystem", e.target.value)} placeholder="Informe o sistema ou digite Não" /></label>
          </div>
        </div>
      )}
      {step === 3 && (
        <div className="form-step">
          <h3>Qualificação</h3>
          <div className="form-grid">
            <label>Investimento previsto<select value={form.budgetRange} onChange={(e) => update("budgetRange", e.target.value)}><option value="">Selecione</option><option>Até R$ 1.000</option><option>R$ 1.000 a R$ 3.000</option><option>R$ 3.000 a R$ 5.000</option><option>R$ 5.000 a R$ 10.000</option><option>Acima de R$ 10.000</option><option>Ainda preciso de orientação</option></select></label>
            <label>Prazo pretendido<select value={form.expectedTimeline} onChange={(e) => update("expectedTimeline", e.target.value)}><option value="">Selecione</option><option>Imediatamente</option><option>Nos próximos 30 dias</option><option>Nos próximos 3 meses</option><option>Ainda estou pesquisando</option></select></label>
          </div>
          <label className="privacy"><input type="checkbox" checked={form.privacy} onChange={(e) => update("privacy", e.target.checked)} /><span>Autorizo o uso destes dados para contato comercial pela MCA TECH. <button type="button" className="inline-policy" onClick={onOpenPrivacy}>Política de privacidade</button>.</span></label>
        </div>
      )}
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-actions">
        {step > 1 && <button type="button" className="button button-ghost" onClick={() => setStep(step - 1)}>Voltar</button>}
        {step < 3 ? <button type="button" className="button button-primary" onClick={next}>Continuar <ArrowRight size={17} /></button> : <button type="submit" className="button button-primary" disabled={status === "loading"}>{status === "loading" ? "Enviando..." : "Enviar solicitação"} <ArrowRight size={17} /></button>}
      </div>
    </form>
  );
}

export default function LandingPage() {
  const [formOpen, setFormOpen] = useState(false);
  const [solution, setSolution] = useState("");
  const [openNonce, setOpenNonce] = useState(0);
  const [consent, setConsent] = useState(() => readConsent());
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [consentError, setConsentError] = useState("");
  const [draftConsent, setDraftConsent] = useState({ analytics: false, marketing: false });
  const openQuote = (selected = "") => { setSolution(selected); setOpenNonce((n) => n + 1); setFormOpen(true); };
  useEffect(() => {
    document.body.classList.toggle("modal-open", formOpen);
    return () => document.body.classList.remove("modal-open");
  }, [formOpen]);
  useEffect(() => {
    if (!consent) return;
    syncMetaPixel(consent);
    if (consent.marketing) captureCampaignAttribution();
  }, [consent]);
  useEffect(() => {
    if (!consent?.marketing) return undefined;
    const cards = document.querySelectorAll("[data-meta-solution]");
    if (!("IntersectionObserver" in window)) {
      cards.forEach((card) => trackViewContent(card.getAttribute("data-meta-solution")));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          trackViewContent(entry.target.getAttribute("data-meta-solution"));
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [consent?.marketing]);
  const updateConsent = (nextConsent) => {
    const normalized = { necessary: true, analytics: nextConsent.analytics === true, marketing: nextConsent.marketing === true };
    try {
      persistConsent(normalized);
    } catch (error) {
      setConsentError(error.message);
      return;
    }
    setConsentError("");
    setConsent({ ...normalized, updatedAt: new Date().toISOString() });
    setDraftConsent({ analytics: normalized.analytics, marketing: normalized.marketing });
    setCookieSettingsOpen(false);
  };
  const openCookieSettings = () => {
    setDraftConsent({ analytics: consent?.analytics === true, marketing: consent?.marketing === true });
    setCookieSettingsOpen(true);
  };

  return (
    <div className="site">
      <Header onQuote={() => openQuote()} />
      <main>
        <section className="hero" id="inicio">
          <div className="hero-grid" />
          <div className="container hero-inner">
            <div className="hero-copy">
              <div className="eyebrow"><span />Software sob medida para sua operação</div>
              <h1>Sua necessidade.<br /><em>Nosso software.</em></h1>
              <p>Desenvolvemos sistemas personalizados, automações e integrações para empresas que precisam reduzir tarefas manuais, melhorar processos e ter mais controle sobre suas operações.</p>
              <div className="hero-actions">
                <button className="button button-primary" onClick={() => openQuote()}>Solicitar proposta personalizada <ArrowRight size={18} /></button>
                <a className="button button-secondary" href="#solucoes">Conhecer soluções</a>
              </div>
              <div className="hero-proof"><span><Check size={15} /> Diagnóstico antes do desenvolvimento</span><span><ShieldCheck size={15} /> Soluções adaptadas ao seu processo</span></div>
            </div>
            <InterfacePreview />
          </div>
        </section>

        <section className="section problems">
          <div className="container">
            <div className="section-heading centered"><span>Identifique o desafio</span><h2>Sua empresa ainda perde tempo com processos manuais?</h2><p>Quando as ferramentas não conversam, a operação paga o preço em retrabalho e falta de controle.</p></div>
            <div className="problem-grid">
              {["Dependência excessiva de planilhas","Informações espalhadas","Retrabalho diário","Falta de integração","Dificuldade para acompanhar resultados","Processos repetitivos","Sistemas que não atendem à operação"].map((item, i) => <article key={item}><span>0{i + 1}</span><p>{item}</p></article>)}
              <article className="problem-result"><Database size={24} /><p><strong>Um sistema pode conectar</strong> pessoas, dados e processos em uma operação mais organizada.</p></article>
            </div>
          </div>
        </section>

        <section className="section solutions" id="solucoes">
          <div className="container">
            <div className="section-heading"><span>Nossas soluções</span><h2>Tecnologia que resolve problemas reais.</h2></div>
            <div className="solution-grid">
              {solutions.map((item) => {
                const Icon = item.icon;
                return <article className="solution-card" data-meta-solution={item.name} key={item.name}><div className="solution-icon"><Icon size={24} /></div><h3>{item.name}</h3><p>{item.text}</p><div className="solution-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><button onClick={() => openQuote(item.name)}>Quero esta solução <ArrowRight size={16} /></button></article>;
              })}
            </div>
          </div>
        </section>

        <section className="section segments" id="segmentos">
          <div className="container">
            <div className="section-heading centered"><span>Por segmento</span><h2>Seu negócio. Seu sistema.</h2><p>Conheça exemplos de funcionalidades que podem ser adaptadas à realidade de cada operação.</p></div>
            <div className="segment-grid">{segments.map((segment) => <article key={segment.title}><div className="segment-art"><div className="segment-window"><i /><i /><i /><div className="segment-chart">{[35, 55, 44, 72, 64, 86].map((h, i) => <b key={i} style={{ height: `${h}%` }} />)}</div></div></div><h3>{segment.title}</h3><ul>{segment.items.map((item) => <li key={item}><Check size={14} />{item}</li>)}</ul></article>)}</div>
          </div>
        </section>

        <section className="section demos">
          <div className="container demo-layout">
            <div className="demo-copy"><div className="eyebrow"><span />Demonstrações</div><h2>Veja a tecnologia tomando forma.</h2><p>Nossa estrutura está preparada para apresentar demonstrações de sistemas como MCA Oficina, MCA Agenda e MCA Gestão.</p><button className="button button-secondary" onClick={() => openQuote()}>Solicitar demonstração</button></div>
            <div className="demo-card"><div className="demo-menu"><b>MCA Oficina</b><i /><i /><i /></div><div className="demo-content"><div className="demo-head"><span>Ordens de serviço</span><b>Nova OS</b></div><div className="demo-table">{["Cliente", "Veículo", "Status"].map((h) => <div key={h}>{h}</div>)}</div>{[["Silva Motors","Gol 1.0","Em andamento"],["Auto Premium","Onix Turbo","Orçamento"],["Transportes Norte","Fiat Ducato","Concluído"]].map((row) => <div className="demo-row" key={row[0]}>{row.map((cell) => <span key={cell}>{cell}</span>)}</div>)}</div><em>Interface conceitual ilustrativa</em></div>
          </div>
        </section>

        <section className="section differentials">
          <div className="container">
            <div className="section-heading centered"><span>Diferenciais</span><h2>Desenvolvimento pensado para o negócio.</h2></div>
            <div className="differential-grid">{[
              [Code2, "Desenvolvimento sob medida", "A solução nasce da operação, não de um modelo engessado."],
              [Users, "Atendimento direto", "Comunicação clara com quem entende tecnologia e processo."],
              [Zap, "Possibilidade de evolução", "A plataforma pode crescer junto com as necessidades da empresa."],
              [Database, "Integrações viáveis", "Conectamos ferramentas existentes quando a arquitetura permite."],
              [ShieldCheck, "Escopo definido", "Funcionalidades, etapas e validações organizadas desde o início."],
              [Smartphone, "Acessível em todos os dispositivos", "Experiências responsivas para desktop, tablet e celular."],
            ].map(([Icon, title, text]) => <article key={title}><Icon size={23} /><h3>{title}</h3><p>{text}</p></article>)}</div>
          </div>
        </section>

        <section className="section methodology" id="metodologia">
          <div className="container">
            <div className="section-heading centered"><span>Metodologia</span><h2>Da sua ideia ao software.</h2></div>
            <div className="method-grid">{[
              ["01","Diagnóstico","Entendemos a empresa e identificamos suas necessidades."],
              ["02","Planejamento","Definimos funcionalidades, escopo, prazo e investimento."],
              ["03","Desenvolvimento","Construímos e validamos a solução em etapas."],
              ["04","Entrega","Implementamos o sistema conforme o escopo contratado."],
            ].map(([number,title,text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
          </div>
        </section>

        <section className="section about" id="sobre">
          <div className="container about-layout"><div><div className="eyebrow"><span />Sobre a MCA TECH</div><h2>Software personalizado para empresas que querem avançar.</h2></div><div><p>A MCA TECH desenvolve soluções tecnológicas sob demanda para pequenas e médias empresas. Atuamos com sistemas de gestão, automações, integrações e aplicações exclusivas.</p><p><strong>Atendimento remoto em todo o Brasil.</strong><br />Atuação em São Carlos — SP.</p></div></div>
        </section>

        <section className="section faq">
          <div className="container faq-layout"><div className="section-heading"><span>Perguntas frequentes</span><h2>Informações importantes antes de começar.</h2></div><div className="faq-list">{faqs.map(([question,answer]) => <details key={question}><summary>{question}<ChevronDown size={18} /></summary><p>{answer}</p></details>)}</div></div>
        </section>

        <section className="final-cta"><div className="container"><span>Pronto para transformar processos?</span><h2>Vamos desenvolver a solução que sua empresa precisa?</h2><p>Conte sobre seu negócio e descubra como a tecnologia pode melhorar seus processos.</p><button className="button button-primary" onClick={() => openQuote()}>Solicitar proposta personalizada <ArrowRight size={18} /></button></div></section>
      </main>

      <footer className="footer" id="contato">
        <div className="container footer-grid"><div><Logo inverse /><p>Desenvolvimento de software sob demanda, automações e integrações para pequenas e médias empresas.</p></div><div><h3>Navegação</h3><a href="#solucoes">Soluções</a><a href="#segmentos">Segmentos</a><a href="#metodologia">Como funciona</a><a href="#sobre">Sobre</a></div><div><h3>Contato</h3><a href="https://www.instagram.com/mcatechsistemas/" target="_blank" rel="noreferrer" onClick={() => trackContact("Instagram")}>Instagram</a><span>São Carlos — SP</span><span>Atendimento remoto em todo o Brasil</span></div><div><h3>Privacidade</h3><button className="footer-action" onClick={() => setPrivacyOpen(true)}>Política de privacidade</button><button className="footer-action" onClick={openCookieSettings}>Gerenciar cookies</button><span>© {new Date().getFullYear()} MCA TECH</span></div></div>
      </footer>

      {formOpen && <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Solicitar proposta"><button className="modal-close" onClick={() => setFormOpen(false)} aria-label="Fechar"><X size={20} /></button><div className="modal-panel"><div className="modal-intro"><span>Solicitar proposta</span><h2>Conte sobre a sua necessidade.</h2><p>Preencha as informações para que possamos avaliar o projeto.</p></div><LeadForm initialSolution={solution} openNonce={openNonce} onClose={() => setFormOpen(false)} onOpenPrivacy={() => setPrivacyOpen(true)} /></div></div>}

      {!consent && <div className="consent-banner" role="region" aria-label="Preferências de cookies">
        <div><strong>Sua privacidade importa</strong><p>Usamos armazenamento necessário para o funcionamento do site. Com sua autorização, o Pixel da Meta mede campanhas de marketing. A categoria analítica está preparada, mas nenhuma ferramenta analítica está ativa atualmente.</p>{consentError && <p className="consent-error" role="alert">{consentError}</p>}<button className="consent-text-button" onClick={() => setPrivacyOpen(true)}>Leia a política de privacidade</button></div>
        <div className="consent-actions">
          <button className="consent-button consent-secondary" onClick={() => updateConsent({ analytics: false, marketing: false })}>Recusar opcionais</button>
          <button className="consent-button consent-secondary" onClick={openCookieSettings}>Preferências</button>
          <button className="consent-button consent-primary" onClick={() => updateConsent({ analytics: true, marketing: true })}>Aceitar todos</button>
        </div>
      </div>}

      {cookieSettingsOpen && <div className="modal-backdrop consent-backdrop" role="dialog" aria-modal="true" aria-label="Preferências de cookies">
        <div className="consent-modal"><button className="modal-close" onClick={() => setCookieSettingsOpen(false)} aria-label="Fechar"><X size={20} /></button>
          <span className="consent-kicker">Preferências de privacidade</span><h2>Escolha como podemos usar cookies.</h2>
          <p>Cookies necessários ficam ativos para o funcionamento básico. As categorias opcionais só são habilitadas com sua autorização.</p>
          <div className="consent-option"><div><strong>Necessários</strong><small>Funcionamento e segurança do site.</small></div><span className="consent-required">Sempre ativos</span></div>
          <label className="consent-option"><div><strong>Analíticos</strong><small>Categoria preparada; nenhum fornecedor está ativo atualmente.</small></div><input type="checkbox" checked={draftConsent.analytics} onChange={(event) => setDraftConsent((current) => ({ ...current, analytics: event.target.checked }))} /></label>
          <label className="consent-option"><div><strong>Marketing</strong><small>Pixel da Meta e mensuração de anúncios.</small></div><input type="checkbox" checked={draftConsent.marketing} onChange={(event) => setDraftConsent((current) => ({ ...current, marketing: event.target.checked }))} /></label>
          {consentError && <p className="consent-error" role="alert">{consentError}</p>}<button className="button button-primary consent-save" onClick={() => updateConsent(draftConsent)}>Salvar preferências</button>
        </div>
      </div>}

      {privacyOpen && <div className="modal-backdrop consent-backdrop" role="dialog" aria-modal="true" aria-label="Política de privacidade">
        <div className="consent-modal privacy-modal"><button className="modal-close" onClick={() => setPrivacyOpen(false)} aria-label="Fechar"><X size={20} /></button>
          <span className="consent-kicker">Privacidade e dados</span><h2>Política de privacidade</h2>
          <p>Os dados enviados pelo formulário são usados pela MCA TECH para avaliar e responder à solicitação comercial. A solicitação só é registrada após o envio bem-sucedido e pode ser consultada pela equipe autorizada.</p>
          <p>Com consentimento de marketing, este site carrega o Meta Pixel (ID 2393139811462030) para medir visualizações de página, visualizações de soluções, cliques em contato, início do formulário e solicitações enviadas. O Pixel não recebe nome, telefone, e-mail, orçamento ou descrição do projeto como parâmetros de evento.</p>
          <p>Parâmetros de campanha (UTMs e fbclid) são preservados na sessão e associados ao lead somente quando o consentimento de marketing está ativo. Sem esse consentimento, não são armazenados para atribuição.</p>
          <p>Você pode alterar ou retirar suas preferências a qualquer momento em “Gerenciar cookies” no rodapé. A política e os procedimentos devem ser revisados pela MCA TECH antes da publicação definitiva.</p>
          <button className="button button-secondary" onClick={() => { setPrivacyOpen(false); openCookieSettings(); }}>Gerenciar preferências</button>
        </div>
      </div>}
    </div>
  );
}
