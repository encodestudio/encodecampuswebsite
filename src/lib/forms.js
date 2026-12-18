import { useCallback, useRef, useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const isEmail = (v) => EMAIL_RE.test(String(v || "").trim());

/** POST JSON to a Pages Function. Resolves with the parsed body; rejects with { status, errors, message }. */
export async function postJSON(url, payload) {
  let res;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw { status: 0, errors: {}, message: "We couldn't reach the server. Check your connection and try again." };
  }
  let body = null;
  try { body = await res.json(); } catch { /* non-JSON error page */ }
  if (res.ok) return body || { ok: true };
  const message =
    res.status === 429
      ? "Too many requests right now. Please wait a few minutes and try again."
      : body?.message || "We couldn't send that right now. Please try again in a moment.";
  throw { status: res.status, errors: body?.errors || {}, message };
}

/**
 * Small state machine shared by every form.
 *   status: idle | sending | done | error
 */
export function useFormSubmit(url) {
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const startedAt = useRef(Date.now());

  const submit = useCallback(
    async (payload, validate) => {
      const local = validate ? validate(payload) : {};
      if (Object.keys(local).length) {
        setErrors(local);
        setMessage("Please check the highlighted fields.");
        setStatus("error");
        return false;
      }
      setStatus("sending");
      setErrors({});
      setMessage("");
      try {
        const data = await postJSON(url, { ...payload, elapsed_ms: Date.now() - startedAt.current });
        setResult(data);
        setStatus("done");
        return true;
      } catch (err) {
        setErrors(err.errors || {});
        setMessage(err.message || "Something went wrong. Please try again.");
        setStatus("error");
        return false;
      }
    },
    [url],
  );

  const reset = useCallback(() => {
    setStatus("idle"); setErrors({}); setMessage(""); setResult(null);
    startedAt.current = Date.now();
  }, []);

  return { status, errors, message, result, submit, reset };
}
