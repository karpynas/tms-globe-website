# Automatic 30-day trial: product design (not built)

**Status: not needed now, kept for later.** Decided on 2026-12-30: the trial form goes to the same mailbox as all other forms, and nothing is to be built. Today "Išbandyti 30 dienų nemokamai" sends a request by e-mail and a person creates the company. The website says exactly that. If this is ever built, it must stay so until everything in "Done when" below is true.

This is a feature of the system, not of the website. It needs its own Jira tasks, migrations and approval. Facts below were read in `tms-main` at `390e1efd`.

## What exists and what is missing

| Part | Today |
|---|---|
| Company | `Account`, created by hand in admin. `clone_account` copies a company with its contacts and prices |
| First user | Only by invitation: `AccountUsers.invitation_code`, valid 5 days, `/accounts/invite/<uuid>/` |
| Rights | A new member gets the rights that have a row in `Permissions`. A fresh database has almost none; production must be checked |
| End date | `Account.expired` and `max_users` exist, but only admin shows them. **Nothing stops access when the date passes** |
| Blocking | `Account.disabled` is checked in the driver app, some integrations and MCP; no such check was found at web sign-in |
| E-mail confirmation | Accepting an invitation proves nothing today: its registration form accepts any address (TC-42 in `docs/llm/analyze/accounts.md`) |
| Abuse protection | Rate limits by address (`users/login_throttle.py`) |

## Proposed flow

1. The visitor fills in the same website form. The answer is always the same, whether the e-mail is known or not.
2. The system stores a **trial request** (new model) and sends a link to confirm the address, valid 24 hours. No company exists yet.
3. After confirmation the system creates, in one transaction, the company with `expired = today + 30`, its settings from a prepared template company, the first membership and its rights. It uses the existing invitation to set a password.
4. The user signs in the usual way. 2FA and passkeys work as for everyone.
5. Reminders 7 days and 1 day before the end. After the end the company is read-only, then closed. Data is deleted only after a period stated in the privacy policy.
6. A person sees all requests in admin, can reject one, extend it or turn it into a paying company.

## Stages

| Stage | What | Value on its own |
|---|---|---|
| 1 | Enforce `expired`, `disabled` and `max_users` everywhere: web, API tokens, driver app, MCP, background tasks | Needed for paying customers too |
| 2 | Store requests, confirm the e-mail, "Create trial" button in admin. A person still approves | No lost requests; most of the manual work gone |
| 3 | Automatic creation with a daily limit and a switch to turn it off | Self-service |

Stage 2 is a good place to stop and look at the real number and quality of requests before stage 3.

## Security

- Confirm the e-mail before anything is created; fix TC-42 first.
- Limits by address, by e-mail domain and in total per day; a CAPTCHA only for the trial form.
- Trial companies start without integrations, MCP and outgoing e-mail to third parties, so that a trial cannot be used for sending spam.
- A template without personal data of real clients.
- Tests that a trial company sees nothing of another company, in every API.

## Decisions needed from people

1. After 30 days: read-only, blocked, or a person calls first? For how long is the data kept?
2. One trial per company code, per e-mail domain, or no limit?
3. Which functions are not in a trial (AI, MCP, e-mail orders cost money per use)?
4. Example data or an empty system?
5. Who receives the notice and calls the customer?
6. Terms of use for a trial: legal text and consent.

## Done when

- The three stages are in production and tested, including the end of a trial.
- The form creates exactly one company when it is sent twice.
- If creation fails halfway, nothing is left behind and the visitor is told so.
- Only then the website text changes from "we will contact you" to "your account is ready".
