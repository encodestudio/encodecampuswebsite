import { useEffect, useRef } from "react";

export function Field({ id, label, optional, error, full, children }) {
  return (
    <div className={`field ${full ? "field--full" : ""} ${error ? "field--error" : ""}`.trim()}>
      <label htmlFor={id}>
        {label} {optional && <span className="opt">(optional)</span>}
      </label>
      {children}
      {error && <span className="field__error" role="alert">{error}</span>}
    </div>
  );
}

/** Off-screen decoy field. Real users never see or fill it; bots usually do. */
export function Honeypot({ value, onChange }) {
  return (
    <div className="hp" aria-hidden="true">
      <label htmlFor="company_website">Leave this field empty</label>
      <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" value={value} onChange={onChange} />
    </div>
  );
}

const SITEKEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;
let scriptPromise;
function loadTurnstile() {
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      s.onload = () => resolve(window.turnstile);
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  return scriptPromise;
}

/** Cloudflare Turnstile widget. Renders nothing unless VITE_TURNSTILE_SITE_KEY is set. */
export function Turnstile({ onToken }) {
  const box = useRef(null);
  useEffect(() => {
    if (!SITEKEY || !box.current) return undefined;
    let widget;
    let gone = false;
    loadTurnstile().then((ts) => {
      if (gone || !ts) return;
      widget = ts.render(box.current, {
        sitekey: SITEKEY,
        callback: (t) => onToken(t),
        "expired-callback": () => onToken(""),
        "error-callback": () => onToken(""),
      });
    }).catch(() => {});
    return () => { gone = true; try { window.turnstile?.remove(widget); } catch { /* noop */ } };
  }, [onToken]);
  return SITEKEY ? <div ref={box} className="turnstile" /> : null;
}
