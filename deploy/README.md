# Deploying the public website

The website is a folder of static files next to the TMS system, on the same domain. If an address has a website file, nginx serves the file; every other address goes to the system exactly as before. No Node.js on the server, no new service, no database change.

```
/www/tms-globe-website/
  releases/2027-01-15/      one version: htdocs/, nginx/, version.txt
  current -> releases/2027-01-15
```

The website source is a separate repository. Its comments and docs are in Lithuanian; everything the server needs (`deploy/`) is in English.

## 1. Build

```
npm ci
npm run release
```

This creates `release/` with `htdocs/` (the site), `nginx/` (the rules) and `version.txt`. The password page of the trial site is not part of it: if any of its files got in, the build would stop with an error.

## 2. Check locally, together with the system

Needs Docker and a running local copy of the system with the `website` app applied. In the system folder, in Git Bash or a Linux shell (on Windows write paths as `C:/...`):

```
export WEBSITE_LOCAL=<website project>/deploy/local
export WEBSITE_RELEASE=<website project>/release
docker compose -f docker-compose.yml -f "$WEBSITE_LOCAL/docker-compose.website.yml" up -d --force-recreate angie
docker compose exec angie angie -t
node <website project>/deploy/check.mjs http://localhost --form
```

If the system was started with `-p <name>` or another `HTTP_PORT`, use the same project name and port here. Angie is the nginx fork of the dev environment. `--form` sends one test request; the e-mail must appear in maildev.

To return the local copy to normal, run `docker compose up -d --force-recreate angie` without the second `-f`.

## 3. Deploy

The system change goes first; until it is deployed, the forms say that sending failed.

1. Copy the contents of `release/` to `/www/tms-globe-website/releases/<date>/`, readable by the nginx user.
2. `ln -sfn /www/tms-globe-website/releases/<date> /www/tms-globe-website/current`
3. First time only: back up the live nginx configuration, then add two lines, as in the system's `etc/nginx.example.conf`:
   - outside `server { }`: `include /www/tms-globe-website/current/nginx/website-http.conf;`
   - inside the `tmsglobe.com` server: `include /www/tms-globe-website/current/nginx/website-server.conf;`
4. `nginx -t && nginx -s reload`
5. `node deploy/check.mjs https://dev.tmsglobe.com`. Without `--form` it sends nothing.
6. In a browser: sign in, open the dashboard, sign out, submit a form and make sure the e-mail has arrived.

First dev.tmsglobe.com, and only then tmsglobe.com.

**Compare with the real server configuration first.** These files were written against `etc/nginx.example.conf`; the live configuration has not been seen.

- The location that passes requests to Django must be called `@uwsgi`. If it has another name, change it in `deploy/nginx/website-server.conf`.
- If the server adds `Strict-Transport-Security`, add the same line to `website-headers.conf`: nginx does not inherit it there.
- If `location = /`, `location = /robots.txt` or `absolute_redirect` is already set, `nginx -t` reports a duplicate; keep the website's one.
- On dev, keep search engines out: add `add_header X-Robots-Tag "noindex" always;` to `website-headers.conf`.

## 4. Roll back

| Problem | What to do |
|---|---|
| A new version of the website | Point `current` to the previous folder in `releases/` with `ln -sfn`, then `nginx -s reload` |
| The website as a whole | Comment out both `include` lines, `nginx -t && nginx -s reload`. The old landing pages are back |

There is no data to restore: the website stores nothing. The redirects from old addresses are permanent (308), so a browser that has already followed one may remember it for a while.

## Later updates

For new texts or pages repeat steps 1, 3.1, 3.2 and 3.5. The system code does not change. `nginx -s reload` is needed only when the `nginx/` folder changed.
