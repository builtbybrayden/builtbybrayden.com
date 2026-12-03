# builtbybrayden.com ✦

A Y2K-desktop portfolio: chrome wordmark, aqua-gel icons, draggable frosted windows, a taskbar with a
start menu, a dial-up boot screen, a sparkle cursor, and a **Cert Binder** where credentials are
holographic trading cards that tilt and flip.

No build step and no framework: plain HTML/CSS/JS. Works on any static host.

```
index.html          the desktop
certs.html          the cert binder
assets/config.js    ← ALL your content: links, about text, status, certs
assets/style.css    the look (+ self-hosted @font-face)
assets/apps.css     each window's skin (fax, terminal, pager, arcade, antivirus, TV…)
assets/boot.js      tiny <head> script (boot-screen flag)
assets/site.js      shared (sparkles, clock, start menu, optional GoatCounter pixel)
assets/desktop.js   windows + boot screen
assets/certs.js     trading cards
assets/fonts/       woff2 fonts, served locally
.well-known/security.txt   where to report vulnerabilities
.nojekyll           lets GitHub Pages serve .well-known/
CNAME               tells GitHub Pages which domain to serve
```

## 1. Make it yours

Everything personal is in `assets/config.js`.

**These update on their own** (no edits needed when you post or push):
- **Blog window**: reads `https://builtbybrayden.github.io/rss.xml` in the visitor's browser, newest post first.
- **GitHub window**: asks the GitHub API for your six most recently pushed repos (forks, archived repos and
  your profile-README repo are skipped).

Both are cached in the visitor's browser for 30 minutes. If they can't load, the window shows the
`posts` / `repos` snapshot in the config instead.

**These you update by hand** in `config.js`:
- `certs`: the Cert Binder. Add `id` and `verify` (a credential URL, such as Credly) to any cert to show them
  on the back of its card.
- The Hack The Box `scores` (rank, level, XP, streak).
- `status`, `about`, `facts`, the LinkedIn `resume` lines, and the X `pager` messages.
- `cves`: the CVE Scanner window. Each entry has `id`, `product`, `score` (CVSS, or `null`), `severity`,
  `title`, `summary`, and `writeup`/`advisory` links.
- The YouTube `videos` list (talks.avi): `id` is the part after `watch?v=`. Videos play through
  `youtube-nocookie.com` and only after a click.
- `analytics.goatcounter`: set to your GoatCounter code (the `xyz` in `xyz.goatcounter.com`) to count
  visits. It is a single image request: no cookies, no script, skipped when the browser sends Do Not Track.

The status widget shows your newest blog post automatically.

### Security notes
Both pages ship a strict Content-Security-Policy `<meta>` tag: scripts, styles and fonts load only from this
site, and the only outside hosts allowed are the GitHub API, your blog's RSS feed, youtube-nocookie.com
and GoatCounter. If you add a new outside service, add its host to the matching directive in **both**
`index.html` and `certs.html`. Keep the scripts in files: an inline `<script>` will be blocked.

To preview locally, run `python3 -m http.server` in this folder and open http://localhost:8000.

## 2. Host it free on GitHub Pages

1. Create a public repo on GitHub named something like `builtbybrayden.com`. Don't use `builtbybrayden.github.io`: that repo is your blog.
2. Push these files to the `main` branch:
   ```bash
   git init && git add . && git commit -m "launch builtbybrayden.com"
   git branch -M main
   git remote add origin https://github.com/builtbybrayden/builtbybrayden.com.git
   git push -u origin main
   ```
3. Repo → **Settings → Pages** → Source: *Deploy from a branch* → `main` / `(root)` → Save.
4. Under **Custom domain**, enter `builtbybrayden.com` (the `CNAME` file here already says this).
5. Recommended: verify the domain at **your profile → Settings → Pages → Add a domain**. GitHub gives you a
   `TXT` record (`_github-pages-challenge-builtbybrayden`) to add in DNS. This stops anyone else from claiming your domain on Pages.

## 3. Point the domain at it (without breaking your email)

Google sold Google Domains to Squarespace in 2023, so domains bought through Google Workspace are now
managed at **Squarespace Domains**. From the Google Admin console go to
**Account → Domains → Manage domains**, then follow the link to manage DNS (or sign in at
`account.squarespace.com/domains` with the same Google account).

In **DNS settings**:

**Do not touch** these. They make your email work:
- `MX` records (Google mail servers)
- `TXT` records for SPF (`v=spf1 include:_spf.google.com …`), `google-site-verification`, and any `google._domainkey` DKIM record
- `_dmarc` if you have one

**Remove** any existing `A`/`AAAA`/`CNAME` records on `@` and `www` that point somewhere else (for example a
"Squarespace Defaults" or parking preset). Remove only the web records, not the Google Workspace preset.

**Add** these:

| Type  | Host  | Value                    |
|-------|-------|--------------------------|
| A     | @     | 185.199.108.153          |
| A     | @     | 185.199.109.153          |
| A     | @     | 185.199.110.153          |
| A     | @     | 185.199.111.153          |
| AAAA  | @     | 2606:50c0:8000::153      |
| AAAA  | @     | 2606:50c0:8001::153      |
| AAAA  | @     | 2606:50c0:8002::153      |
| AAAA  | @     | 2606:50c0:8003::153      |
| CNAME | www   | builtbybrayden.github.io |

DNS changes usually take minutes, and sometimes a few hours. When GitHub's Pages settings show a green
"DNS check successful", tick **Enforce HTTPS** (the certificate can take up to about an hour to issue).

Check from a terminal:
```bash
dig +short builtbybrayden.com
dig +short MX builtbybrayden.com   # should still list Google's servers
```

### Want the blog on `blog.builtbybrayden.com`?
Add a `CNAME` record for host `blog` pointing at wherever the blog is hosted (Hashnode, Ghost, Medium custom
domain, a second Pages repo, and so on), following that platform's custom-domain guide.

### Alternatives
Cloudflare Pages or Netlify work the same way: connect the repo, add the custom domain, and create the
DNS records they show you. Leave the MX/TXT email records alone in every case.
