const CONSENT_KEY = "mca-cookie-consent-v1";
const ATTRIBUTION_KEY = "mca-campaign-attribution-v1";
const DEFAULT_META_PIXEL_ID = "2393139811462030";
const META_PIXEL_ID = (import.meta.env.VITE_META_PIXEL_ID || DEFAULT_META_PIXEL_ID).trim();

const EMPTY_ATTRIBUTION = {
  utmSource: "",
  utmMedium: "",
  utmCampaign: "",
  utmContent: "",
  utmTerm: "",
  fbclid: "",
};

let pixelInitialized = false;
let marketingConsent = false;
const viewedContents = new Set();
const leadEvents = new Set();

function isAdminPage() {
  return typeof window !== "undefined" && window.location.pathname.startsWith("/admin");
}

function getFbq() {
  return typeof window !== "undefined" && typeof window.fbq === "function" ? window.fbq : null;
}

function canTrack() {
  return Boolean(
    typeof window !== "undefined" &&
    import.meta.env.PROD &&
    META_PIXEL_ID &&
    marketingConsent &&
    !isAdminPage() &&
    getFbq()
  );
}

export function readConsent() {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(CONSENT_KEY);
    if (!stored) return null;
    const parsed = JSON.parse(stored);
    return {
      necessary: true,
      analytics: parsed.analytics === true,
      marketing: parsed.marketing === true,
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : "",
    };
  } catch {
    return null;
  }
}

export function hasMarketingConsent() {
  return marketingConsent;
}

export function persistConsent(consent) {
  if (typeof window === "undefined") return;
  const safeConsent = {
    necessary: true,
    analytics: consent.analytics === true,
    marketing: consent.marketing === true,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(safeConsent));
  } catch {
    throw new Error("Não foi possível salvar suas preferências de privacidade neste navegador.");
  }
  syncMetaPixel(safeConsent);
  if (safeConsent.marketing) captureCampaignAttribution();
  else {
    try {
      window.sessionStorage.removeItem(ATTRIBUTION_KEY);
    } catch {
      // Storage may be unavailable; tracking remains disabled after consent is withdrawn.
    }
  }
  window.dispatchEvent(new CustomEvent("mca-consent-updated", { detail: safeConsent }));
}

function ensurePixelStub() {
  if (getFbq()) return window.fbq;
  const fbq = function (...args) {
    if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
    else fbq.queue.push(args);
  };
  fbq.queue = [];
  fbq.loaded = true;
  fbq.version = "2.0";
  window.fbq = fbq;
  window._fbq = fbq;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  const firstScript = document.getElementsByTagName("script")[0];
  if (firstScript?.parentNode) firstScript.parentNode.insertBefore(script, firstScript);
  else document.head.appendChild(script);
  return fbq;
}

export function syncMetaPixel(consent) {
  const consentGranted = consent?.marketing === true;
  const shouldEnable = Boolean(
    typeof window !== "undefined" &&
    import.meta.env.PROD &&
    META_PIXEL_ID &&
    consentGranted &&
    !isAdminPage()
  );
  const fbq = getFbq();

  if (!consentGranted || isAdminPage()) {
    if (pixelInitialized && marketingConsent && fbq) {
      fbq("consent", "revoke");
      window.__mcaMetaLastPageView = null;
      window.__mcaMetaConsentRevoked = true;
      viewedContents.clear();
    }
    marketingConsent = false;
    return;
  }

  marketingConsent = true;
  if (!shouldEnable) return;

  if (!pixelInitialized) {
    const initializedFbq = ensurePixelStub();
    initializedFbq("init", META_PIXEL_ID);
    pixelInitialized = true;
    trackPageView();
    return;
  }

  if (fbq && window.__mcaMetaConsentRevoked) {
    fbq("consent", "grant");
    window.__mcaMetaConsentRevoked = false;
    window.__mcaMetaLastPageView = null;
    trackPageView();
    return;
  }
}

export function trackPageView() {
  if (!canTrack()) return;
  const path = window.location.pathname;
  if (window.__mcaMetaLastPageView === path) return;
  window.__mcaMetaLastPageView = path;
  window.fbq("track", "PageView");
}

export function trackViewContent(contentName) {
  if (!canTrack() || !contentName || viewedContents.has(contentName)) return;
  viewedContents.add(contentName);
  window.fbq("track", "ViewContent", {
    content_name: contentName,
    content_category: "Soluções MCA TECH",
  });
}

export function trackContact(channel) {
  if (!canTrack() || !channel) return;
  window.fbq("track", "Contact", { content_name: channel });
}

export function trackFormStart() {
  if (!canTrack()) return;
  window.fbq("trackCustom", "FormStart", { form_name: "Solicitação de proposta" });
}

export function trackLead(eventId) {
  if (!canTrack() || !eventId || leadEvents.has(eventId)) return;
  const storageKey = "mca-meta-lead-events-v1";
  try {
    const previous = JSON.parse(window.sessionStorage.getItem(storageKey) || "[]");
    if (previous.includes(eventId)) return;
    previous.push(eventId);
    window.sessionStorage.setItem(storageKey, JSON.stringify(previous.slice(-100)));
  } catch {
    if (leadEvents.has(eventId)) return;
  }
  leadEvents.add(eventId);
  window.fbq("track", "Lead", {}, { eventID: eventId });
}

export function captureCampaignAttribution() {
  if (typeof window === "undefined" || !marketingConsent) return { ...EMPTY_ATTRIBUTION };
  let saved = {};
  try {
    const parsed = JSON.parse(window.sessionStorage.getItem(ATTRIBUTION_KEY) || "{}");
    saved = parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    saved = {};
  }
  const params = new URLSearchParams(window.location.search);
  const queryAttribution = {
    utmSource: params.get("utm_source") || "",
    utmMedium: params.get("utm_medium") || "",
    utmCampaign: params.get("utm_campaign") || "",
    utmContent: params.get("utm_content") || "",
    utmTerm: params.get("utm_term") || "",
    fbclid: params.get("fbclid") || "",
  };
  const attribution = {};
  for (const [key, fallback] of Object.entries(EMPTY_ATTRIBUTION)) {
    attribution[key] = String(saved[key] || queryAttribution[key] || fallback).slice(0, key === "fbclid" ? 300 : 150);
  }
  try {
    window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(attribution));
  } catch {
    return attribution;
  }
  return attribution;
}
