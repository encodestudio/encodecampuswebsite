// GET /api/health — deployment sanity check. Reports *whether* things are configured, never their values.
export const onRequestGet = ({ env }) =>
  new Response(
    JSON.stringify({
      ok: true,
      service: "encode-campus-forms",
      database: Boolean(env.DB),
      email: Boolean(env.RESEND_API_KEY) || String(env.EMAIL_DRY_RUN).toLowerCase() === "true",
      notifyAddress: Boolean(env.CONTACT_FORM_TO),
      turnstile: Boolean(env.TURNSTILE_SECRET_KEY),
    }),
    { headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } },
  );
