// Cookie consent + non-sensitive UI preferences. Never store personal data or credentials here.
const KEY = "sbh_consent";
const PREFS = "sbh_prefs";

export function getConsent() {
  const m = document.cookie.match(new RegExp("(?:^|; )" + KEY + "=([^;]*)"));
  try { return m ? JSON.parse(decodeURIComponent(m[1])) : null; } catch { return null; }
}

export function setConsent(consent) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${KEY}=${encodeURIComponent(JSON.stringify(consent))}; max-age=${60 * 60 * 24 * 180}; path=/; SameSite=Lax${secure}`;
  if (!consent.preferences) localStorage.removeItem(PREFS);
  window.dispatchEvent(new Event("consent-changed"));
}

const allowed = () => getConsent()?.preferences === true;

export function getPref(key, fallback) {
  if (!allowed()) return fallback;
  try { return JSON.parse(localStorage.getItem(PREFS) || "{}")[key] ?? fallback; } catch { return fallback; }
}

export function setPref(key, value) {
  if (!allowed()) return;
  try {
    const p = JSON.parse(localStorage.getItem(PREFS) || "{}");
    p[key] = value;
    localStorage.setItem(PREFS, JSON.stringify(p));
  } catch { /* storage unavailable */ }
}
