const { createClient } = require("@supabase/supabase-js");
const { randomUUID } = require("node:crypto");

const text = (value, maxLength = 300) =>
  typeof value === "string" ? value.trim().replace(/\s+/g, " ").slice(0, maxLength) : "";

function scoreLead(body) {
  let score = 10;
  if (/proprietário|sócio|diretor|gestor/i.test(body.role)) score += 25;
  if (body.companyName) score += 15;
  if (body.problemDescription && body.problemDescription.length > 30) score += 15;
  if (/acima|5\.000|10\.000/i.test(body.budgetRange)) score += 20;
  else if (/3\.000|1\.000/i.test(body.budgetRange)) score += 10;
  if (/imediatamente|30 dias/i.test(body.expectedTimeline)) score += 15;
  if (body.serviceInterest) score += 10;
  return Math.min(100, score);
}

function qualification(score) {
  if (score >= 70) return "quente";
  if (score >= 40) return "morno";
  return "frio";
}

module.exports = async function handler(req, res) {
  res.setHeader("Allow", "POST");
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Método não permitido." });
  }

  const body = req.body || {};
  const phoneDigits = text(body.phone, 30).replace(/\D/g, "");
  const required = [
    [body.name, "Informe o nome do responsável."],
    [body.companyName, "Informe o nome da empresa."],
    [body.role, "Informe o cargo ou função."],
    [body.segment, "Informe o segmento."],
    [phoneDigits.length >= 10, "Informe um WhatsApp válido."],
    [body.serviceInterest, "Selecione a solução desejada."],
    [body.problemDescription, "Descreva o problema que deseja resolver."],
    [body.currentProcess, "Informe como o processo é realizado atualmente."],
    [body.budgetRange, "Selecione o investimento previsto."],
    [body.expectedTimeline, "Selecione o prazo pretendido."],
    [body.privacy === true, "É necessário confirmar a ciência sobre o uso dos dados."],
  ];

  const invalid = required.find(([valid]) => !valid);
  if (invalid) return res.status(400).json({ ok: false, error: invalid[1] });

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey) {
    return res.status(503).json({
      ok: false,
      error: "O armazenamento de leads ainda não está configurado no ambiente.",
    });
  }

  try {
    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const score = scoreLead(body);
    const lead = {
      name: text(body.name, 120),
      company_name: text(body.companyName, 160),
      role: text(body.role, 100),
      email: text(body.email, 180) || null,
      phone: phoneDigits,
      business_segment: text(body.segment, 100),
      service_interest: text(body.serviceInterest, 100),
      problem_description: text(body.problemDescription, 2000),
      current_process: text(body.currentProcess, 1000),
      existing_system: text(body.existingSystem, 300) || null,
      estimated_users: text(body.estimatedUsers, 50) || null,
      budget_range: text(body.budgetRange, 100),
      expected_timeline: text(body.expectedTimeline, 100),
      score,
      qualification: qualification(score),
      status: "Novo lead",
      source: body.marketingConsent === true && (body.utmSource || body.fbclid) ? "campaign" : "landing_page",
      utm_source: body.marketingConsent === true ? text(body.utmSource, 150) || null : null,
      utm_medium: body.marketingConsent === true ? text(body.utmMedium, 150) || null : null,
      utm_campaign: body.marketingConsent === true ? text(body.utmCampaign, 150) || null : null,
      utm_content: body.marketingConsent === true ? text(body.utmContent, 150) || null : null,
      utm_term: body.marketingConsent === true ? text(body.utmTerm, 150) || null : null,
      fbclid: body.marketingConsent === true ? text(body.fbclid, 300) || null : null,
      meta_event_id: randomUUID(),
      landing_page: text(body.landingPage, 250) || "/",
      privacy_notice_version: "1.0",
      privacy_acknowledged_at: new Date().toISOString(),
    };

    const { data: duplicate } = await supabase
      .from("leads")
      .select("id")
      .eq("phone", lead.phone)
      .gte("created_at", new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString())
      .limit(1);

    if (duplicate && duplicate.length) {
      return res.status(409).json({ ok: false, error: "Esta solicitação já foi registrada recentemente." });
    }

    const { error } = await supabase.from("leads").insert(lead).select("id").single();
    if (error) throw error;
    return res.status(201).json({ ok: true, eventId: lead.meta_event_id });
  } catch (error) {
    console.error("Lead storage failed", error.code || "UNKNOWN");
    return res.status(500).json({ ok: false, error: "Não foi possível registrar sua solicitação." });
  }
};
