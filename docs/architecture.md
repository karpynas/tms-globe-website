# Public website and TMS system: decisions and assumptions

For the independent reviewer and for whoever maintains this later. Deployment: `deploy/README.md`.

```
visitor ── Cloudflare ── nginx ─┬─ address has a website file ─→ static files (this project)
                                └─ everything else ────────────→ Django, MCP, media (tms-main, unchanged)
website form ── POST /api/v1/website/requests/ ─→ app "website" ─→ mail server ─→ DEFAULT_EMAIL
```

## Decisions

| # | Decision | Why | Rejected alternative |
|---|---|---|---|
| 1 | The website is its own repository and its own release | Texts change often, the system rarely. A website release cannot break the system, and the other way round | Pages inside Django: every text change would be a system release |
| 2 | Static files, no Node.js in production | No new service to run, patch or restart; nothing of the website runs on the server | A Next.js server behind nginx |
| 3 | Same domain, all system addresses unchanged | Sessions, CSRF cookies, passkeys (bound to the domain), invitation links, MCP and OAuth addresses registered in other products all depend on it | System on a subdomain: users signed out, passkeys and MCP connections re-registered |
| 4 | nginx gives the website only what has a file; Django is the default | A new system address works without touching the website rules | A list of system addresses with the website as default: one forgotten address breaks the product |
| 5 | The build stops if a file would take a system address (`scripts/release.mjs`) | Decision 4 is safe only while names do not overlap | A rule in a document only |
| 6 | One small endpoint in the system; nothing else changes there | The system already has the mail settings, the sender and Cloudflare-aware rate limits | An external form service (visitor data leaves the company); reusing the old form views (they hide mail errors and have no limits) |
| 7 | The e-mail is sent within the request, not by Celery | The visitor may be told "sent" only when the mail server has accepted it. Celery workers are also not restarted by `make up` | A queue: "sent" would mean only "queued" |
| 8 | Requests are not stored | No migration, no personal data to protect or delete. If sending fails, the visitor sees the phone and e-mail | A table of requests: useful later, see `trial-signup-design.md` |
| 8a | All visitor forms, the 30-day trial included, go to the same address as the old forms (`DEFAULT_EMAIL`). Decided by Andrius on 2026-12-30 | One mailbox the team already uses; a person creates the trial account | A separate address for each form; automatic accounts |
| 9 | Spam: hidden field, own origin only, JSON only, 5 requests in 10 minutes from one address | Stops simple robots without a puzzle or a third-party script | CAPTCHA now. If spam appears, first add a Cloudflare rule for this one address |
| 10 | No third-party scripts on the website | It shares the domain with signed-in customers: such a script could act in their name | Analytics tags added directly |
| 11 | The old landing pages stay in the system | Rollback is two lines in nginx | Deleting them now |
| 12 | The trial site on Vercel stays separate, with a password and test-mode forms | A safe place to review texts. Its password code (`*.trial.ts`) is not in the production build | One build with a switch at run time |

## What the website may change in the system's behaviour

Only these, and all are intended:

- `/` leads to the website in the visitor's language. Signing out leads to `/`, so it ends there too.
- `/<language>/` shows the new home page.
- The old public pages and news redirect to new pages. The full list is `Seni-adresai.xlsx` in the handoff package; the source is `lib/redirects.ts`.
- `/robots.txt` and `/sitemap.xml` come from the website.

## Assumptions that nobody has confirmed

| # | Assumption | If it is wrong | How to check |
|---|---|---|---|
| A1 | The live nginx is close to `etc/nginx.example.conf` and passes to Django through `@uwsgi` | `nginx -t` fails or website addresses without a file give an error | Compare the files on the server before the change |
| A2 | The unmerged `deploy` branch (Docker in production) does not go live first | Other paths and another web server | Ask Mindaugas and Vadim |
| A3 | The present `DEFAULT_EMAIL` receives mail without problems | Requests are lost although the site says "sent" | Send one form on dev and one after launch, find both |
| A4 | The production mail settings have a time limit | A silent mail server would hold a uWSGI worker | Set `'timeout': 10` in `MAILERS['default']['OPTIONS']`; Django has none by default |
| A5 | SPF and DKIM of the sender domain are correct | E-mails go to spam | Look at the headers of the received test e-mail |
| A6 | Production uses the shared Redis cache | Each worker counts the request limit on its own | `CACHES` in the live settings |
| A7 | Cloudflare does not cache HTML for this domain | Visitors keep old pages, or the wrong language at `/` | Cache rules in Cloudflare; the `cf-cache-status` header |
| A8 | Strict-Transport-Security is not set in nginx (it was absent from live answers on 2026-12-30) | The website pages would lose it | Live configuration; see `deploy/README.md` |
| A9 | There are no other public pages or news than those found by following links | Some old links lead only to the knowledge centre | Google Search Console |
| A10 | Prices, VAT, privacy policy and translations are final | Wrong public information | The owner of each text confirms it |

## Tests

| Test | What it proves | Where |
|---|---|---|
| `src/apps/website/tests` in tms-main | What is accepted, refused, limited and e-mailed; that a failure is not hidden | System tests |
| `deploy/check.mjs` | Every page, every redirect, languages, headers; 152 language variants of system addresses plus API, OAuth, MCP and static. With `--save` and `--compare`: the system answers the same before and after | Any environment |
| `deploy/together.spec.ts` | Forms in a browser, delivered exactly once; sign in, visit the website, still signed in, sign out | Local only |
| `npm test` | The website itself: texts, 9 languages, layout, accessibility | Trial build |

2FA, passkeys and an MCP connection need a person with a device: the steps are in `deploy/README.md`, part 3.

## Rules for later changes

- A new website page must not have `accounts`, `dashboard`, `invoices`, `orders`, `trips`, `news`, `i18n` or `jsi18n` right after the language. The build checks it.
- A new file directly under `/` needs a rule in `website-server.conf`; the build reminds you.
- A new top-level address in the system must not be `/images/` or `/_next/`.
- A new form field goes to the system first (`WebsiteRequestSerializer`), then to the website (`content/forms.ts`).
- A new language of the system goes into `website-http.conf` and `deploy/check.mjs`.
