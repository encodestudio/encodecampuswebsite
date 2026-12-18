# Deploying to Cloudflare Pages

Goal: `https://encodecampus.encodestudio.in` served by Cloudflare Pages, with the forms working
(D1 for leads, Resend for email). Allow ~30–40 minutes. You need:

- the Cloudflare account that hosts **encodestudio.in** (the same one as the Encode Studio site)
- access to the GitHub repo `encodestudio/encodecampuswebsite`
- a free [Resend](https://resend.com) account (email sending)

Run the CLI steps from the repo root after `npm install`.

---

## 1. Create the D1 database (leads)

```bash
npx wrangler login
npx wrangler d1 create encodecampus
```

Copy the printed `database_id` into **`wrangler.toml`** (`database_id = "…"`), commit it, then
create the tables:

```bash
npm run db:migrate:remote
```

## 2. Set up email (Resend)

1. In Resend → **Domains** → add `encodestudio.in`. Resend shows 3–4 DNS records (SPF, DKIM, …).
2. Add them in **Cloudflare → encodestudio.in → DNS** (set to *DNS only*), then click *Verify* in Resend.
3. Resend → **API Keys** → create a key with *Sending access*. Keep it for step 4.

> The “From” addresses must belong to a verified domain. an address like `name@encodestudio.in` is covered by
> verifying `encodestudio.in`. If you use `web@encodecampus.encodestudio.in` as the internal
> sender, verify that subdomain too — or simply use `web@encodestudio.in`.

## 3. Create the Pages project

Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git** → pick
`encodestudio/encodecampuswebsite`.

| Setting | Value |
|---|---|
| Production branch | `main` (use `cloudflare-react` first if you want to preview before merging) |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `NODE_VERSION` = `22` |

Save and deploy. The first build gives you a `*.pages.dev` URL. Because `wrangler.toml` declares
the project, the D1 binding (`DB`) is picked up from it automatically.

## 4. Add the secrets

Pages project → **Settings → Variables and Secrets → Production → Add** (type **Secret**), or use
the CLI (`--project-name encodecampus`):

| Name | Value |
|---|---|
| `CONTACT_FORM_TO` | who is notified of new leads (comma-separate for several) |
| `CONTACT_FORM_CC` | optional extra recipients |
| `DEFAULT_FROM_EMAIL` | internal sender, e.g. `Encode Campus <web@encodestudio.in>` |
| `CUSTOMER_ACK_FROM` | sender of the customer acknowledgement, e.g. `Your Name <name@encodestudio.in>` |
| `RESEND_API_KEY` | the key from step 2 |
| `IP_HASH_SALT` | any long random string (used to hash IPs for rate limiting) |

```bash
npx wrangler pages secret put RESEND_API_KEY --project-name encodecampus
```

Re-deploy (Deployments → ⋯ → *Retry deployment*) after adding secrets.

## 5. Spam protection with Turnstile (recommended)

The forms already include a honeypot and a per-IP rate limit. Add Cloudflare Turnstile so bots
can't use the acknowledgement email to spam third parties:

1. Cloudflare → **Turnstile → Add site** → hostname `encodecampus.encodestudio.in`, widget *Managed*.
2. Add the **secret key** as the Pages secret `TURNSTILE_SECRET_KEY`.
3. Put the **site key** (public) in a committed file named `.env.production`:
   ```
   VITE_TURNSTILE_SITE_KEY=0x4AAAA...
   ```
   Commit and push; the widget then appears on the forms. Until the secret is set, Turnstile is not enforced.

## 6. Attach the domain `encodecampus.encodestudio.in`

1. **First remove the old DNS record**: Cloudflare → DNS → delete the `A` record
   `encodecampus → <EC2 Elastic IP>` (a leftover record blocks the next step).
2. Pages project → **Custom domains → Set up a custom domain** → `encodecampus.encodestudio.in`.
   Because the zone is on Cloudflare, the DNS record and certificate are created automatically.

## 7. Verify

```bash
curl -s https://encodecampus.encodestudio.in/api/health
# {"ok":true,"database":true,"email":true,"notifyAddress":true,"turnstile":true,...}
```

Then, in a browser: open a few pages (`/pricing`, `/features/fees-finance`), reload them, submit the
**Book a demo** form, and confirm that (a) you receive the notification, (b) the test address gets
the acknowledgement, and (c) the lead is in D1:

```bash
npm run db:query:remote -- "SELECT id, created_at, organisation, segment, email_status FROM demo_requests ORDER BY id DESC LIMIT 5"
```

`email_status` is `sent`, `partial`, `failed` or `unconfigured` — anything other than `sent`
tells you a notification needs a manual follow-up (the lead itself is never lost).

## 8. Nice-to-haves

- **Web Analytics**: Pages project → Metrics → enable *Web Analytics* (cookieless, no code changes).
- **Rate limiting**: Security → WAF → Rate limiting rules → `POST /api/*`, e.g. 10 requests/10 min/IP.
- **Branch previews**: every non-production branch gets its own preview URL automatically.
- **Updating content**: edit `src/data/*.js` (modules, solutions, pricing, FAQs, articles), push, done.

## 9. Decommission the AWS server

Once the new site is live: terminate the EC2 instance, **release the Elastic IP** (it is billed when
unattached), and delete the old MySQL data if you no longer need it. The previous Django/MySQL
version remains in git history if you ever want it.

---

## Reference

**Environment (Functions):** `CONTACT_FORM_TO` (required), `CONTACT_FORM_CC`, `DEFAULT_FROM_EMAIL`,
`CUSTOMER_ACK_FROM`, `RESEND_API_KEY`, `IP_HASH_SALT`, `TURNSTILE_SECRET_KEY`, `EMAIL_DRY_RUN` (dev only).

**Endpoints:** `POST /api/demo`, `POST /api/contact`, `POST /api/newsletter`, `GET /api/health`.

**Behaviour:** the lead is written to D1 *first*, then emails are sent. The visitor sees success if
the lead was stored or the team was notified; they only see an error (and can retry) if neither worked.

**Troubleshooting**

| Symptom | Check |
|---|---|
| `/api/health` says `"database": false` | D1 binding missing — confirm `database_id` in `wrangler.toml`, redeploy |
| Form says it couldn't send | Pages → Functions → *Real-time logs*; `email_status` column in D1 |
| No emails but leads saved | `RESEND_API_KEY` missing/invalid, or the From domain isn't verified in Resend |
| `429` on submit | per-IP limit (8/hour) — wait, or raise `RATE_LIMIT_PER_HOUR` in `server/db.js` |
| Custom domain stuck *pending* | an old `A`/`CNAME` for the same hostname still exists in DNS |
